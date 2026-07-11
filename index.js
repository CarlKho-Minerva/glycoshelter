// Additional shelter records are kept in plain JavaScript so the static site works
// when opened locally and does not depend on fetch() or a JSON web server.
const additionalShelterDirectory = [
  {
    id: "sf-baldwin-safe",
    name: "Baldwin SAFE Navigation Center (SoMa)",
    address: "74 6th St, San Francisco, CA 94103",
    coords: [37.7812, -122.4097],
    bed_capacity: 180,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Egg and Vegetable Scramble", "Oatmeal", "Fresh Orange", "Low-fat Milk"],
      glycemic_index_category: "LOW",
      metabolic_risk_score: 3.1,
      risk_factors: "Oatmeal and whole fruit provide fiber, while eggs add protein that can slow glucose absorption.",
      recommended_alternatives: "Choose unsweetened oatmeal and eat the orange whole rather than as juice."
    }
  },
  {
    id: "sf-711-post",
    name: "711 Post Semi-Congregate Shelter (Tenderloin)",
    address: "711 Post St, San Francisco, CA 94109",
    coords: [37.7874, -122.4132],
    bed_capacity: 280,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Turkey Chili", "Pinto Beans", "Garden Salad", "Cornbread"],
      glycemic_index_category: "MEDIUM",
      metabolic_risk_score: 4.8,
      risk_factors: "Beans and turkey add fiber and protein, but the cornbread increases the meal's refined carbohydrate load.",
      recommended_alternatives: "Prioritize chili and salad; keep the cornbread portion small."
    }
  },
  {
    id: "sf-hospitality-house",
    name: "Hospitality House Shelter (Tenderloin)",
    address: "146 Leavenworth St, San Francisco, CA 94102",
    coords: [37.7827, -122.4144],
    bed_capacity: 22,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Chicken Vegetable Soup", "Mixed Greens", "Whole-grain Roll", "Apple"],
      glycemic_index_category: "LOW",
      metabolic_risk_score: 2.9,
      risk_factors: "Vegetables, lean protein, whole grains, and whole fruit create a balanced carbohydrate profile.",
      recommended_alternatives: "Pair the apple with the meal and avoid sweetened drinks when available."
    }
  },
  {
    id: "sf-division-circle",
    name: "Division Circle Navigation Center (Mission)",
    address: "224 S Van Ness Ave, San Francisco, CA 94103",
    coords: [37.7710, -122.4174],
    bed_capacity: 186,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Roast Chicken", "White Rice", "Black Beans", "Steamed Carrots"],
      glycemic_index_category: "MEDIUM",
      metabolic_risk_score: 5.0,
      risk_factors: "White rice can raise glucose quickly, partially moderated by beans, vegetables, and chicken.",
      recommended_alternatives: "Take a half portion of rice and add extra beans or vegetables."
    }
  },
  {
    id: "sf-embarcadero-safe",
    name: "Embarcadero SAFE Navigation Center",
    address: "555 Beale St, San Francisco, CA 94105",
    coords: [37.7865, -122.3891],
    bed_capacity: 200,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Baked Fish", "Quinoa", "Green Beans", "Unsweetened Yogurt"],
      glycemic_index_category: "LOW",
      metabolic_risk_score: 2.2,
      risk_factors: "Lean protein, non-starchy vegetables, and a moderate portion of quinoa support a slower glucose response.",
      recommended_alternatives: "Choose plain yogurt and keep sauces on the side."
    }
  },
  {
    id: "sf-bayshore-nav",
    name: "Bayshore Navigation Center (Bayview)",
    address: "125 Bayshore Blvd, San Francisco, CA 94124",
    coords: [37.7446, -122.4040],
    bed_capacity: 128,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Beef and Bean Burrito", "Spanish Rice", "Corn", "Fruit Cup"],
      glycemic_index_category: "HIGH",
      metabolic_risk_score: 7.6,
      risk_factors: "A large flour tortilla, rice, corn, and sweetened fruit can combine into a high carbohydrate load.",
      recommended_alternatives: "Eat the burrito filling without part of the tortilla and skip either rice or the fruit syrup."
    }
  },
  {
    id: "sf-central-waterfront",
    name: "Central Waterfront Navigation Center (Dogpatch)",
    address: "600 25th St, San Francisco, CA 94107",
    coords: [37.7526, -122.3835],
    bed_capacity: 64,
    source: "DATASF",
    menu_safety_payload: {
      menu_items: ["Lentil Curry", "Brown Rice", "Roasted Cauliflower", "Cucumber Salad"],
      glycemic_index_category: "LOW",
      metabolic_risk_score: 2.7,
      risk_factors: "Lentils and vegetables add substantial fiber; brown rice contributes a moderate carbohydrate portion.",
      recommended_alternatives: "Favor lentils and vegetables and keep rice to about one quarter of the plate."
    }
  }
];
