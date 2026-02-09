const foodData = {
  chicken: { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  rice: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  egg: { calories: 155, protein: 13, carbs: 1.1, fat: 11 },
  banana: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  oats: { calories: 389, protein: 16.9, carbs: 66, fat: 6.9 }
};

window.onload = () => {
  const select = document.getElementById("foodSelect");
  for (let food in foodData) {
    const option = document.createElement("option");
    option.value = food;
    option.textContent = food.toUpperCase();
    select.appendChild(option);
  }
};
