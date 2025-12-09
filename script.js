// 零食数据库 - 按热量范围分类
const snacksDatabase = {
    low: [ // 50-100卡路里
        { name: "苹果（中等大小）", calories: "约95卡" },
        { name: "香蕉（小）", calories: "约90卡" },
        { name: "草莓（1杯）", calories: "约50卡" },
        { name: "蓝莓（1杯）", calories: "约85卡" },
        { name: "小番茄（1杯）", calories: "约27卡" },
        { name: "希腊酸奶（100g）", calories: "约59卡" },
        { name: "水煮蛋（1个）", calories: "约72卡" },
        { name: "杏仁（10颗）", calories: "约70卡" }
    ],
    medium: [ // 100-200卡路里
        { name: "全麦面包（2片）", calories: "约160卡" },
        { name: "燕麦片（1杯）", calories: "约158卡" },
        { name: "牛奶（250ml）", calories: "约122卡" },
        { name: "鸡胸肉（100g）", calories: "约165卡" },
        { name: "金枪鱼罐头（水浸，100g）", calories: "约116卡" },
        { name: "奇亚籽（1汤匙）", calories: "约63卡" },
        { name: "牛油果（1/4个）", calories: "约80卡" },
        { name: "黑巧克力（70%以上，20g）", calories: "约110卡" }
    ],
    high: [ // 200-300卡路里
        { name: "坚果混合装（30g）", calories: "约180卡" },
        { name: "蛋白质棒（1根）", calories: "约200卡" },
        { name: "煮玉米（1根）", calories: "约123卡" },
        { name: "红薯（中等大小）", calories: "约112卡" },
        { name: "希腊酸奶配蜂蜜（200g）", calories: "约180卡" },
        { name: "鸡蛋三明治（全麦面包）", calories: "约250卡" },
        { name: "毛豆（1杯）", calories: "约187卡" },
        { name: "奶酪条（2条）", calories: "约140卡" }
    ]
};

// 表单提交事件监听
document.getElementById('calorieForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateCalorieDeficit();
});

// 计算热量缺口函数
function calculateCalorieDeficit() {
    // 获取用户输入
    const gender = document.getElementById('gender').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const studyHours = parseFloat(document.getElementById('studyHours').value);
    const sleepHours = parseFloat(document.getElementById('sleepHours').value);
    
    // 1. 计算基础代谢率(BMR) - 简化公式
    let bmr;
    if (gender === 'male') {
        bmr = weight * 24; // 男性BMR公式：体重(kg) × 24
    } else {
        bmr = weight * 23; // 女性BMR公式：体重(kg) × 23
    }
    
    // 2. 计算总消耗热量(TDEE)
    // 活动系数：基础值1.2，备考每小时增加5%，睡眠每小时减少2%
    const activityFactor = 1.2 + (studyHours * 0.05) - (sleepHours * 0.02);
    const tdee = bmr * activityFactor;
    
    // 3. 计算推荐热量缺口（TDEE的12%，健康减重标准）
    const deficitPercentage = 0.12;
    const calorieDeficit = tdee * deficitPercentage;
    
    // 4. 计算目标摄入热量
    const targetCalories = tdee - calorieDeficit;
    
    // 5. 推荐零食（根据热量缺口大小）
    const recommendedSnacks = getRecommendedSnacks(calorieDeficit);
    
    // 显示结果
    displayResults(bmr, tdee, calorieDeficit, targetCalories, recommendedSnacks);
}

// 根据热量缺口推荐零食
function getRecommendedSnacks(calorieDeficit) {
    let snackCategory;
    
    if (calorieDeficit < 200) {
        snackCategory = 'low';
    } else if (calorieDeficit < 400) {
        snackCategory = 'medium';
    } else {
        snackCategory = 'high';
    }
    
    // 从对应类别中随机选择3种零食
    const snacks = snacksDatabase[snackCategory];
    const shuffled = [...snacks].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
}

// 显示计算结果
function displayResults(bmr, tdee, calorieDeficit, targetCalories, snacks) {
    // 更新结果显示
    document.getElementById('bmr').textContent = Math.round(bmr) + ' 卡路里';
    document.getElementById('tdee').textContent = Math.round(tdee) + ' 卡路里';
    document.getElementById('calorieDeficit').textContent = Math.round(calorieDeficit) + ' 卡路里';
    document.getElementById('targetCalories').textContent = Math.round(targetCalories) + ' 卡路里';
    
    // 更新零食推荐
    const snacksContainer = document.getElementById('snacks');
    snacksContainer.innerHTML = '';
    
    snacks.forEach(snack => {
        const snackItem = document.createElement('div');
        snackItem.className = 'snack-item';
        snackItem.innerHTML = `
            <div class="snack-name">${snack.name}</div>
            <div class="snack-calories">${snack.calories}</div>
        `;
        snacksContainer.appendChild(snackItem);
    });
    
    // 显示结果区域
    const resultSection = document.getElementById('result');
    resultSection.classList.remove('hidden');
    
    // 滚动到结果区域
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 添加输入验证
function validateInput() {
    const inputs = document.querySelectorAll('input, select');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value) {
            isValid = false;
            input.style.borderColor = '#f5576c';
        } else {
            input.style.borderColor = '#e1e5e9';
        }
    });
    
    return isValid;
}

// 为输入框添加实时验证
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value) {
            this.style.borderColor = '#e1e5e9';
        }
    });
});