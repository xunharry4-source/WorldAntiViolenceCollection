import rulesData from "./data/rules_v2.json";
import solutionTemplates from "./data/solution_templates.json";

export type CreditorType = "BANK" | "LICENSED_LENDER" | "THIRD_PARTY";
export type Method = "PHONE" | "SMS" | "IM" | "EMAIL" | "LETTER";
export type Ability = "NONE" | "LIMITED" | "PARTIAL" | "FULL";
export type Amount = "SMALL" | "MEDIUM" | "LARGE";

export type AnalyzeInput = {
  country: "CN" | "US" | "UK";
  creditorType: CreditorType;
  method: Method;
  ability: Ability;
  amount: Amount;
  flags: {
    vagueProposal: boolean;
    partialPaymentRequested: boolean;
    harassment: boolean;
    sensitiveInfoRequested: boolean;
  };
};

export type Plan = {
  risk_level: "low" | "medium" | "high";
  solution_id: string;
  solution: any;
  matched_rule_ids: string[];
  recommended: string[];
  do_not: string[];
  scripts: string[];
  explain?: any;
  impact_guidance?: any;
  stage: "STAGE_1"|"STAGE_2"|"STAGE_3"|"STAGE_4";
};

function stageFromFlags(flags: AnalyzeInput["flags"]): Plan["stage"] {
  if (flags.vagueProposal || flags.partialPaymentRequested) return "STAGE_1";
  if (flags.harassment || flags.sensitiveInfoRequested) return "STAGE_4";
  return "STAGE_2";
}

function matchRule(input: AnalyzeInput, rule: any): boolean {
  const s = rule.scope;
  if (!s.countries?.includes(input.country)) return false;
  if (s.creditor_types && !s.creditor_types.includes(input.creditorType)) return false;
  if (s.collection_methods && !s.collection_methods.includes(input.method)) return false;
  if (s.repayment_ability && !s.repayment_ability.includes(input.ability)) return false;
  if (s.debt_amount && !s.debt_amount.includes(input.amount)) return false;
  return true;
}

function pickSolution(solutionId: string){
  const all = (solutionTemplates as any).solutions || [];
  return all.find((x:any)=> x.solution_id === solutionId) || all[0];
}

export function analyze(input: AnalyzeInput): Plan {
  const allRules = (rulesData as any).rules || [];
  const stage = stageFromFlags(input.flags);

  const matched = allRules
    .filter((r:any) => matchRule(input, r))
    .sort((a:any,b:any) => (b.priority||0) - (a.priority||0));

  let picked = matched[0];
  let solutionId = picked?.solution_hint || (stage === "STAGE_1" ? "VERIFY_AND_DELAY" : "REQUEST_CLARIFICATION");
  if (stage === "STAGE_4") solutionId = "EVIDENCE_AND_ESCALATE";

  const solution = pickSolution(solutionId);

  const recommended = picked?.recommended || solution.do_now || [];
  const do_not = picked?.do_not || solution.avoid || [];
  const scripts = (picked?.scripts_pack || []).map((x:any)=>x.text).filter(Boolean);
  const explain = picked?.explain || null;

  const risk_level = picked?.risk_level || (stage === "STAGE_4" ? "high" : stage === "STAGE_1" ? "high" : "medium");
  const impact_guidance = buildImpactGuidance(input);

  return {
    risk_level,
    solution_id: solutionId,
    solution,
    matched_rule_ids: matched.map((x:any)=>x.id).slice(0, 3),
    recommended,
    do_not,
    scripts: scripts.length ? scripts : (solution.scripts || []),
    explain,
    impact_guidance,
    stage
  };
}

export function quickCheckScore(answers: {q1:boolean;q2:boolean;q3:boolean;q4:boolean;q5:boolean}) {
  let score = 0;
  if (answers.q1) score += 1;
  if (answers.q2) score += 1;
  if (answers.q3) score += 1;
  if (answers.q4) score += 1;
  if (answers.q5) score -= 1;
  let level: "good"|"ok"|"bad" = "ok";
  if (score >= 4) level = "good";
  else if (score <= 1) level = "bad";
  return { score, level };
}

function buildImpactGuidance(input: AnalyzeInput){
  const show = input.creditorType === "THIRD_PARTY" || input.flags.harassment || input.flags.vagueProposal || input.flags.partialPaymentRequested;
  if (!show) return null;

  const workShow = input.creditorType === "THIRD_PARTY";
  const lifeShow = input.flags.harassment || input.method === "PHONE" || input.flags.vagueProposal;
  const familyShow = input.flags.sensitiveInfoRequested;

  return {
    note: "以下为常见情况说明，并非一定发生；影响程度取决于沟通方式与应对策略。",
    work: workShow ? {
      possible: "在一些情况下，如果沟通渠道未被明确限制，对方可能尝试通过工作电话或单位前台联系。",
      mitigation: ["明确仅接受个人联系方式沟通", "避免在工作时间接听相关电话", "转为书面沟通，减少非必要联系"]
    } : null,
    daily_life: lifeShow ? {
      possible: "若沟通频率较高，可能影响作息和日常安排。",
      mitigation: ["设定固定沟通时间", "不回应重复催促", "保留沟通记录"]
    } : null,
    family: familyShow ? {
      possible: "在联系方式未受控或信息泄露的情况下，家人可能被间接联系。",
      mitigation: ["核查并更新联系方式", "明确不同意联系无关人员", "避免在公开渠道留下个人信息"]
    } : null
  };
}
