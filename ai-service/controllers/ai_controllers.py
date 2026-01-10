from services.scoring_service import calculate_risk_score
from services.prioritization import determine_priority
from services.dca_assignment import select_best_dca

def score_case(case_data):
    risk_score = calculate_risk_score(case_data)
    priority = determine_priority(risk_score)

    return {
        "caseId": case_data.get("caseId"),
        "riskScore": risk_score,
        "priority": priority
    }

def assign_dca(case_data):
    dca = select_best_dca(case_data)

    return {
        "caseId": case_data.get("caseId"),
        "assignedDCA": dca
    }
