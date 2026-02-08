<script setup>
const materialsPrice = ref(3870);

const installationPrice = ref(1450);

const complexPrice = computed(() => {
    return materialsPrice.value + installationPrice.value;
});

const area = ref(1);

const total = computed(() => {
    return (area.value * complexPrice.value).toLocaleString("ru-RU");
});

const handleInput = (event) => {
    let value = event.target.value.replace(/\D/g, "");
    if (value === "" || parseInt(value) < 1) value = "1";
    area.value = parseInt(value) || 1;
};
</script>

<template>
    <div class="walls__calculator">
        <div class="walls__calculator-wrap">
            <div class="walls__calculator-wrap-left">
                <div class="calculator-wrap__left-heading">
                    <h4 class="walls__calculator-title">Калькулятор</h4>
                    <span class="walls__calculator-subtitle"
                        >Рассчитайте стоимость вашей площади</span
                    >
                </div>

                <div class="walls__calculator-composition">
                    <div class="walls__calculator-input-wrap">
                        <input
                            :value="area"
                            @input="handleInput"
                            type="number"
                            min="1"
                            class="walls__calculator-input"
                        />
                        <span class="walls__calculator-input-suffix suffix-stile">м²</span>
                    </div>

                    <span class="walls__calculator-composition-equals">=</span>

                    <div class="calculator-composition__result">
                        <div class="calculator-composition__result-wrap">
                            <span class="result-wrap__total">
                                {{ total }}
                            </span>
                        </div>
                        <span
                            class="calculator-composition__result-total-suffix suffix-stile"
                            >руб.</span
                        >
                    </div>
                </div>
            </div>
            <div class="divider"></div>
            <div class="walls__calculator-wrap-right">
                <div class="walls__calculator-materials-block">
                    <div class="material-item">
                        <h5 class="material-item__title">Материалы и крепеж</h5>
                        <span class="material-item__price">
                            {{ materialsPrice }} руб/м²
                        </span>
                    </div>

                    <div class="material-item">
                        <h5 class="material-item__title">Монтажные работы</h5>
                        <span class="material-item__price">
                            {{ installationPrice }} руб/м²
                        </span>
                    </div>

                    <div class="material-item">
                        <h5 class="material-item__title">Комплекс</h5>
                        <span class="material-item__price">
                            {{ complexPrice }} руб/м²
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.suffix-stile {
font-weight: 500;
line-height: 32px;
color: rgba(150, 159, 167, 1);
}
.calculator-composition__result {
    display: flex;
    gap: 8px;
}
.calculator-composition__result-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 144px;
    height: 56px;
    background-color: rgba(244, 245, 247, 1);
    border-radius: 8px;
}
.walls__calculator-composition-equals {
    margin-inline: 16px;
}

.walls__calculator-composition {
    display: flex;
}
.walls__calculator-input {
    text-align: center;
    line-height: 32px;
    width: 144px;
    height: 56px;
    border: 1px solid rgba(150, 159, 167, 1);
    border-radius: 8px;
    margin-right: 8px;
}

.walls__calculator-input::placeholder {
    text-align: center;
}

.divider {
    width: 1px;
    height: 136px;
    background-color: rgba(238, 240, 242, 1);
    margin-right: 56px;
    margin-left: 60px;
}
.walls__calculator {
    max-width: 1328px;
    min-height: 136px;
    border-top: 1px solid rgba(236, 238, 241, 1);
    background-color: white;
}

.walls__calculator-wrap-left {
    display: flex;
    padding: 38px 0 38px 40px;
}

.walls__calculator-wrap-right {
    padding: 24px 40px 40px 0;
}
.calculator-wrap__left-heading {
    display: flex;
    flex-direction: column;
    gap: 7px;
    padding-right: 73px;
}
.walls__calculator-wrap {
    display: flex;
    align-items: end;
}

.walls__calculator-title {
    font-weight: 500;
    line-height: 32px;
}

.walls__calculator-subtitle {
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
    color: rgba(43, 44, 48, 0.5);
}

.walls__calculator-materials-block {
    min-width: 331px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.material-item {
    display: flex;
    justify-content: space-between;
}

.material-item__title {
    font-size: 14px;
    line-height: 20px;
}

.material-item__price {
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
}
</style>
