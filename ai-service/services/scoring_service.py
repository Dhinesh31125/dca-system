from utils.rules_engine import RISK_WEIGHTS

def calculate_risk_score(case):
    """
    Simple rule-based risk scoring
    """

    score = 0

    overdue_days = case.get("overdueDays", 0)
    invoice_amount = case.get("amount", 0)
    previous_defaults = case.get("previousDefaults", 0)

    score += overdue_days * RISK_WEIGHTS["overdue_days"]
    score += invoice_amount * RISK_WEIGHTS["amount"]
    score += previous_defaults * RISK_WEIGHTS["previous_defaults"]

    return round(score, 2)
