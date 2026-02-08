<script setup>
const showCalculator = ref(false);

const toggleCalculator = () => {
    showCalculator.value = !showCalculator.value;
};
</script>

<template>
    <section class="walls">
        <h2 class="walls__title">Стены</h2>

        <div class="walls__wrapper">
            <div class="walls__isolation">
                <span class="walls__isolation-state">
                    максимальная звукоизоляция
                </span>
            </div>

            <div class="walls__content">
                <picture class="walls__picture">
                    <img
                        src="/assets/room.svg"
                        alt="Звукоизоляционная бескаркасная облицовка"
                        class="walls__picture-img"
                        width="522"
                        height="397"
                    />
                </picture>

                <div class="walls__content-right">
                    <h3 class="walls__content-title">
                        ЗИПС-III-Ультра. Звукоизоляционная<br />
                        бескаркасная облицовка
                    </h3>
                    <div class="walls__content-description">
                        <p class="content-description__info">
                            Максимальный эффект при наименьшей толщине. Спасает
                            от шумов средней громкости — разговоры, телевизор,
                            лающая собака
                        </p>
                        <div class="content-description__property">
                            <div
                                class="content-description__property-item-first item-style"
                            >
                                ≈ 11 дБ
                            </div>
                            <div
                                class="content-description__property-item-second item-style"
                            >
                                55 м
                            </div>
                            <div
                                class="content-description__property-item-last item-style"
                            >
                                35 кг/пм
                            </div>
                        </div>
                    </div>

                    <div class="walls__content-order" @click="toggleCalculator" style="cursor: pointer; user-select: none;">
                        <button class="content-order__button">
                            Заказать звонок
                        </button>
                        <div class="content-order__price">
                            <div class="content-order__price-text">
                                Примерная стоимость из расчета на м²
                            </div>
                            <picture class="content-order__price-pic">
                                <img
                                    src="/assets/down-arrow.svg"
                                    alt="Стрелка вниз разворачивает Калькулятор"
                                    width="12"
                                    height="8"
                                    :style="{transform: showCalculator ? 'rotate(180deg)' : 'rotate(0deg)',transition: 'transform 0.2s ease'}"  
                                />
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Calculator v-show="showCalculator" />
    </section>
</template>

<style scoped>
.walls__calculator {
    animation: smoothRise 0.5s ease-out;
}

@keyframes smoothRise {
    0% {
        opacity: 0;
        transform: translateY(-20px);
        border-top-color: transparent;
    }
    60% {
        opacity: 0.8;
        transform: translateY(-3px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
        border-top-color: rgba(236, 238, 241, 1);
    }
}
.walls {
    margin: 100px auto;
    width: 1329px;
    min-height: 552px;
}
.walls__title {
    margin-bottom: 64px;
    line-height: 32px;
}

.walls__wrapper {
    background-color: #fff;
    height: 416px;
}

.walls__isolation {
    display: flex;
    justify-content: flex-end;
    padding-right: 40px;
}

.walls__isolation-state {
    background-color: #f9e9e6;
    padding: 0 6px;
    font-weight: 500;
    font-size: 12px;
    margin-bottom: 24px;
}

.walls__content {
    display: flex;
    justify-content: space-between;
}

.walls__content-right {
    max-width: 725px;
    height: 328px;
    padding-right: 40px;
}

.walls__content-title {
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    margin-bottom: 45px;
}

.content-description__info {
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    max-width: 427px;
}

.walls__content-description {
    display: flex;
    justify-content: space-between;
    margin-bottom: 67px;
}

.content-description__property {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    font-size: 14px;
    line-height: 20px;
    padding: 2px 0 10px 0;
}
.content-description__property:last-child {
    flex-wrap: wrap;
}
.content-description__property-item-first::before {
    content: "";
    display: inline-block;
    background: url(/assets/arw.svg) center/contain no-repeat;
    width: 30px;
    height: 10px;
    padding-right: 5px;
}
.content-description__property-item-second::before {
    content: "";
    display: inline-block;
    background: url(/assets/arrow.svg) center/contain no-repeat;
    width: 22px;
    height: 20px;
}

.content-description__property-item-last {
    grid-column: 2;
}
.content-description__property-item-last::before {
    content: "";
    display: inline-block;
    background: url(/assets/scales.svg) center/contain no-repeat;
    width: 18px;
    height: 16px;
}

.item-style {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 2px solid var(--color-interface-light);
    border-radius: 8px;
    max-height: 40px;
    padding: 10px 14px;
    text-align: right;
}

.item-style:first-child {
    gap: 5px;
}

.walls__content-order {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
}

.content-order__button {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    width: 166px;
    height: 56px;
    border-radius: 8px;
    color: #fff;
    background-color: #56cab6;
}

.content-order__price {
    display: flex;
    align-items: center;
    column-gap: 10px;
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
}
.content-order__price-text {
    max-height: 18px;
    border-bottom: 1px solid var(--color-interface-dark);
}
.content-order__price-pic {
    display: flex;
}
</style>
