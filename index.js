const questions = document.querySelectorAll(".question");


questions.forEach(function(question) {

    question.addEventListener("click" , function() {
        const currentItem = question.closest(".faq-item");
        const isOpen = currentItem.classList.contains("is-open");

        document.querySelectorAll(".faq-item").forEach(function(item) {
            item.classList.remove("is-open");
            item.querySelector(".answer").hidden = true;
        });

        if(!isOpen) {
            currentItem.classList.add("is-open");
            currentItem.querySelector(".answer").hidden = false;
        }
    });
});