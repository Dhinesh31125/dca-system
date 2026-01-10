def select_best_dca(case):
    """
    Rule-based DCA assignment
    """

    region = case.get("region", "default")
    amount = case.get("amount", 0)

    if amount > 100000:
        return "DCA_ENTERPRISE"
    elif region == "south":
        return "DCA_SOUTH_ZONE"
    else:
        return "DCA_GENERAL"
