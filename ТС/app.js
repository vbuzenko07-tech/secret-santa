
$(document).ready(function () {

    // =========================================
    // 1. ПЕРЕВІРКА ПІДКЛЮЧЕННЯ JQUERY
    // =========================================

    console.log("jQuery підключено!");
    console.log("Версія jQuery:", jQuery.fn.jquery);


    // =========================================
    // 2. ПОЧАТКОВИЙ СПИСОК ПОДАРУНКІВ
    // =========================================

    let gifts = [
        { name: "Новорічний пряник", price: 60, ready: false },
        { name: "Набір какао", price: 85, ready: false },
        { name: "Мініблокнот", price: 100, ready: false },
        { name: "Ароматична свічка", price: 90, ready: false },
        { name: "Новорічні шкарпетки", price: 95, ready: false },
        { name: "Шоколадний набір", price: 80, ready: false },
        { name: "Брелок із ялинкою", price: 50, ready: false },
        { name: "Бальзам для губ", price: 75, ready: false },
        { name: "Новорічна чашка", price: 100, ready: false },
        { name: "Набір кольорових ручок", price: 70, ready: false },
        { name: "Ялинкова прикраса", price: 65, ready: false },
        { name: "Плюшевий брелок", price: 90, ready: false },
        { name: "Набір стікерів", price: 45, ready: false },
        { name: "Мініпазл", price: 80, ready: false },
        { name: "Крем для рук", price: 85, ready: false },
        { name: "Новорічна листівка", price: 30, ready: false },
        { name: "Подарункові цукерки", price: 70, ready: false },
        { name: "Підставка під чашку", price: 60, ready: false },
        { name: "Маска для обличчя", price: 45, ready: false },
        { name: "Новорічний блокнот", price: 90, ready: false },
        { name: "Мінігірлянда", price: 100, ready: false },
        { name: "Зимовий магніт", price: 40, ready: false },
        { name: "Закладки для книг", price: 55, ready: false },
        { name: "Печиво з передбаченнями", price: 80, ready: false },
        { name: "Антистрес-іграшка", price: 90, ready: false },
        { name: "Пакет із солодощами", price: 95, ready: false },
        { name: "Новорічний набір чаю", price: 85, ready: false }
    ];


    // =========================================
    // 3. ОНОВЛЕННЯ СТАТИСТИКИ
    // =========================================

    function updateStats() {

        const total = gifts.length;

        const ready = gifts.filter(function (gift) {
            return gift.ready;
        }).length;

        const remaining = total - ready;

        $("#total-count").text(total);
        $("#ready-count").text(ready);
        $("#remaining-count").text(remaining);

        $("#stats").text(
            "Ідей: " + total + ", готово: " + ready
        );

    }


    // =========================================
    // 4. ВІДОБРАЖЕННЯ КАРТОК ПОДАРУНКІВ
    // =========================================

    function renderGifts() {

        const searchText = $("#gift-search").val().trim().toLowerCase();

        const state = $("#gift-state").val();

        const order = $("#gift-order").val();

        // Фільтрація подарунків

        let filteredGifts = gifts.filter(function (gift) {

            const matchesSearch = gift.name.toLowerCase().includes(searchText);

            const matchesState =
                state === "all" ||
                (state === "ready" && gift.ready) ||
                (state === "pending" && !gift.ready);

            return matchesSearch && matchesState;

        });


        // Сортування за ціною

        filteredGifts.sort(function (a, b) {

            if (order === "asc") {
                return a.price - b.price;
            }

            return b.price - a.price;

        });


        // Очищення попереднього списку

        $("#gift-list").empty();


        // Якщо подарунків немає

        if (filteredGifts.length === 0) {

            $("#gift-list").append(
                $("<li>")
                    .addClass("no-results")
                    .text("На жаль, подарунків за вашим запитом не знайдено 🎁")
            );

        }


        // Створення карток

        filteredGifts.forEach(function (gift) {

            const originalIndex = gifts.indexOf(gift);

            const $card = $("<li>").addClass("gift-card");

            if (gift.ready) {
                $card.addClass("ready");
            }

            $card.attr("data-index", originalIndex);


            // Верхня частина картки

            const $top = $("<div>").addClass("gift-card-top");

            const $number = $("<span>")
                .addClass("gift-number")
                .text("GIFT №" + String(originalIndex + 1).padStart(2, "0"));

            const $status = $("<span>")
                .addClass("gift-status")
                .text(gift.ready ? "✓ ГОТОВО" : "В ПІДГОТОВЦІ");


            $top.append($number, $status);


            // Назва подарунка

            const $name = $("<h3>")
                .addClass("gift-name")
                .text(gift.name);


            // Ціна

            const $price = $("<p>")
                .addClass("gift-price")
                .text(gift.price + " грн");


            // Кнопка зміни статусу

            const $bottom = $("<div>").addClass("gift-card-bottom");

            const $button = $("<button>")
                .attr("type", "button")
                .addClass("gift-ready")
                .text(gift.ready ? "Повернути у список" : "Подарунок готовий");


            $bottom.append($button);


            // Збираємо картку

            $card.append($top, $name, $price, $bottom);

            $("#gift-list").append($card);

        });


        // Кількість знайдених подарунків

        $("#visible-count").text(
            "Знайдено подарунків: " + filteredGifts.length
        );

    }


    // =========================================
    // 5. ДОДАВАННЯ НОВОГО ПОДАРУНКА
    // =========================================

    $("#gift-form").on("submit", function (event) {

        event.preventDefault();

        const name = $("#gift-name").val().trim();

        const price = Number($("#gift-price").val());


        // Перевірка назви

        if (name === "") {

            showMessage("Введіть назву подарунка", "error");

            $("#gift-name").focus();

            return;

        }


        // Перевірка ціни

        if ($("#gift-price").val().trim() === "" ||
            !Number.isFinite(price) ||
            price <= 0) {

            showMessage("Введіть ціну, більшу за 0 грн", "error");

            $("#gift-price").focus();

            return;

        }


        // Перевірка бюджету

        if (price > 100) {

            showMessage("Бюджет Таємного Санти — до 100 грн", "error");

            $("#gift-price").focus();

            return;

        }


        // Створення нового подарунка

        const newGift = {
            name: name,
            price: price,
            ready: false
        };

        gifts.push(newGift);


        // Очищення полів

        $("#gift-name").val("");
        $("#gift-price").val("");


        // Повідомлення

        showMessage("Ідею успішно додано! 🎁", "success");


        // Оновлення сторінки

        updateStats();
        renderGifts();

    });


    // =========================================
    // 6. ВИВЕДЕННЯ ПОВІДОМЛЕНЬ
    // =========================================

    function showMessage(text, type) {

        $("#message")
            .removeClass("success error")
            .addClass(type)
            .text(text);

    }


    // =========================================
    // 7. ЗМІНА СТАТУСУ ПОДАРУНКА
    // =========================================

    $("#gift-list").on("click", ".gift-ready", function () {

        const $card = $(this).closest(".gift-card");

        const index = Number($card.attr("data-index"));

        // Зміна статусу в масиві

        gifts[index].ready = !gifts[index].ready;

        // Оновлення карток та статистики

        renderGifts();
        updateStats();

    });


    // =========================================
    // 8. ПОШУК ПОДАРУНКІВ
    // =========================================

    $("#gift-search").on("input", function () {

        renderGifts();

    });


    // =========================================
    // 9. ФІЛЬТРАЦІЯ ЗА СТАНОМ
    // =========================================

    $("#gift-state").on("change", function () {

        renderGifts();

    });


    // =========================================
    // 10. СОРТУВАННЯ ЗА ЦІНОЮ
    // =========================================

    $("#gift-order").on("change", function () {

        renderGifts();

    });


    // =========================================
    // 11. ВИПАДКОВИЙ ВИБІР ПОДАРУНКА
    // =========================================

    $("#random-gift").on("click", function () {

        const availableGifts = gifts.filter(function (gift) {
            return !gift.ready;
        });

        if (availableGifts.length === 0) {

            showMessage(
                "Усі подарунки вже підготовлено! 🎄",
                "success"
            );

            return;

        }


        // Вибираємо випадкову ідею

        const randomIndex = Math.floor(
            Math.random() * availableGifts.length
        );

        const selectedGift = availableGifts[randomIndex];

        const originalIndex = gifts.indexOf(selectedGift);


        // Скидаємо пошук і фільтр

        $("#gift-search").val("");
        $("#gift-state").val("all");

        renderGifts();


        // Знаходимо вибрану картку

        const $selectedCard = $(
            '#gift-list .gift-card[data-index="' + originalIndex + '"]'
        );

        // Виділяємо картку

        $selectedCard.addClass("random-highlight");

        // Плавно прокручуємо до неї

        $("html, body").animate({
            scrollTop: $selectedCard.offset().top - 110
        }, 600);


        showMessage(
            "🎁 Випадкова ідея: " + selectedGift.name,
            "success"
        );

    });


    // =========================================
    // 12. СНІГ НА СТОРІНЦІ
    // =========================================

    function createSnowflake() {

        const $snowflake = $("<div>")
            .addClass("snowflake")
            .text("❄");

        const left = Math.random() * 100;

        const size = Math.random() * 12 + 8;

        const duration = Math.random() * 5 + 6;

        $snowflake.css({
            left: left + "%",
            fontSize: size + "px",
            animationDuration: duration + "s"
        });

        $("#snow").append($snowflake);


        // Видаляємо сніжинку після завершення анімації

        setTimeout(function () {

            $snowflake.remove();

        }, duration * 1000);

    }


    // Створюємо сніжинки з інтервалом

    setInterval(function () {

        createSnowflake();

    }, 350);


    // =========================================
    // 13. ПОЧАТКОВИЙ ЗАПУСК
    // =========================================

    updateStats();

    renderGifts();

});
