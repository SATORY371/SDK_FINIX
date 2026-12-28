(() => {
    const storageKey = "sdk-finix-repair-mobile-offers-v1";
    const whatsappNumber = "51953664980";
    const offerForm = document.querySelector("#offer-form");
    const validationForm = document.querySelector("#validation-form");
    const offersList = document.querySelector("#offers-list");
    const offerSelect = document.querySelector("#validation-offer");
    const offerCount = document.querySelector("#offer-count");
    const managerStatus = document.querySelector("#manager-status");
    const validationStatus = document.querySelector("#validation-status");
    const validationSubmit = document.querySelector("#validation-submit");

    function isOffer(value) {
        return value !== null &&
            typeof value === "object" &&
            typeof value.id === "string" &&
            typeof value.title === "string" &&
            typeof value.benefit === "string" &&
            typeof value.description === "string" &&
            typeof value.requirements === "string" &&
            typeof value.expiresAt === "string";
    }

    function readOffers() {
        const savedOffers = localStorage.getItem(storageKey);
        if (savedOffers === null) return [];

        const parsedOffers = JSON.parse(savedOffers);
        if (!Array.isArray(parsedOffers) || !parsedOffers.every(isOffer)) {
            throw new Error("El contenido guardado no tiene el formato esperado.");
        }
        return parsedOffers;
    }

    function saveOffers(offers) {
        localStorage.setItem(storageKey, JSON.stringify(offers));
    }

    function createTextElement(tagName, className, text) {
        const element = document.createElement(tagName);
        element.className = className;
        element.textContent = text;
        return element;
    }

    function isOfferActive(offer) {
        const expiration = new Date(`${offer.expiresAt}T23:59:59`);
        return !Number.isNaN(expiration.getTime()) && expiration >= new Date();
    }

    function renderOffers() {
        let offers;
        try {
            offers = readOffers();
        } catch (error) {
            managerStatus.textContent = `No se pudieron cargar las ofertas: ${error.message}`;
            validationStatus.textContent = "Revisa el almacenamiento de este navegador antes de solicitar una validación.";
            offersList.replaceChildren(createTextElement("p", "empty-state", "No se pudieron cargar las ofertas guardadas."));
            return;
        }

        const activeOffers = offers.filter(isOfferActive);
        offersList.replaceChildren();
        offerSelect.replaceChildren(new Option(
            activeOffers.length ? "Selecciona una oferta" : "No hay ofertas disponibles",
            ""
        ));
        offerCount.textContent = `${activeOffers.length} ${activeOffers.length === 1 ? "oferta" : "ofertas"}`;
        validationSubmit.disabled = activeOffers.length === 0;

        if (activeOffers.length === 0) {
            const empty = document.createElement("div");
            empty.className = "empty-state";
            empty.appendChild(createTextElement("h3", "", "Aún no hay ofertas vigentes"));
            empty.appendChild(createTextElement("p", "", "Cuando agreguemos una promoción, aparecerá aquí con sus requisitos y fecha de vencimiento."));
            offersList.appendChild(empty);
            return;
        }

        activeOffers.forEach(offer => {
            const card = document.createElement("article");
            card.className = "offer-card";
            card.appendChild(createTextElement("p", "offer-benefit", offer.benefit));
            card.appendChild(createTextElement("h3", "", offer.title));
            card.appendChild(createTextElement("p", "offer-description", offer.description));
            card.appendChild(createTextElement("p", "offer-requirements", `Requisitos: ${offer.requirements}`));
            card.appendChild(createTextElement("p", "offer-expiration", `Válida hasta ${offer.expiresAt}`));

            const actions = document.createElement("div");
            actions.className = "offer-actions";
            const selectButton = document.createElement("button");
            selectButton.className = "button button-primary";
            selectButton.type = "button";
            selectButton.textContent = "Solicitar validación";
            selectButton.addEventListener("click", () => {
                offerSelect.value = offer.id;
                validationForm.scrollIntoView({ behavior: "smooth", block: "center" });
                validationForm.elements.customerName.focus({ preventScroll: true });
            });
            actions.appendChild(selectButton);

            const deleteButton = document.createElement("button");
            deleteButton.className = "button button-danger";
            deleteButton.type = "button";
            deleteButton.textContent = "Eliminar";
            deleteButton.setAttribute("aria-label", `Eliminar oferta: ${offer.title}`);
            deleteButton.addEventListener("click", () => {
                const confirmed = window.confirm(`¿Eliminar la oferta "${offer.title}" de este dispositivo?`);
                if (!confirmed) return;
                try {
                    saveOffers(readOffers().filter(item => item.id !== offer.id));
                    managerStatus.textContent = "La oferta se eliminó de este dispositivo.";
                    renderOffers();
                } catch (error) {
                    managerStatus.textContent = `No se pudo eliminar la oferta: ${error.message}`;
                }
            });
            actions.appendChild(deleteButton);
            card.appendChild(actions);
            offersList.appendChild(card);
            offerSelect.add(new Option(offer.title, offer.id));
        });
    }

    offerForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!offerForm.reportValidity()) return;

        const formData = new FormData(offerForm);
        const offer = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            title: formData.get("title").trim(),
            benefit: formData.get("benefit").trim(),
            description: formData.get("description").trim(),
            requirements: formData.get("requirements").trim(),
            expiresAt: formData.get("expiresAt")
        };

        if (new Date(`${offer.expiresAt}T23:59:59`) < new Date()) {
            managerStatus.textContent = "La fecha de vencimiento debe ser hoy o una fecha futura.";
            return;
        }
        if (Object.values(offer).some(value => typeof value === "string" && value.trim() === "")) {
            managerStatus.textContent = "Completa todos los campos de la oferta.";
            return;
        }

        try {
            saveOffers([...readOffers(), offer]);
            offerForm.reset();
            managerStatus.textContent = "Oferta agregada y guardada en este dispositivo.";
            renderOffers();
        } catch (error) {
            managerStatus.textContent = `No se pudo guardar la oferta: ${error.message}`;
        }
    });

    validationForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!validationForm.reportValidity()) return;

        let offer;
        try {
            offer = readOffers().find(item => item.id === offerSelect.value && isOfferActive(item));
        } catch (error) {
            validationStatus.textContent = `No se pudo verificar la oferta: ${error.message}`;
            return;
        }
        if (!offer) {
            validationStatus.textContent = "Selecciona una oferta vigente para continuar.";
            renderOffers();
            return;
        }

        const formData = new FormData(validationForm);
        const message = [
            "Hola, quiero solicitar la validación manual de una oferta de SDK FINIX.",
            `Oferta: ${offer.title} (${offer.benefit})`,
            `Nombre: ${formData.get("customerName").trim()}`,
            `Mi WhatsApp: ${formData.get("customerPhone").trim()}`,
            `Perfiles o enlaces para validar: ${formData.get("verificationLinks").trim() || "Los enviaré por este chat si son necesarios."}`,
            `Requisitos de la oferta: ${offer.requirements}`,
            "Confirmo que cumplo los requisitos y solicito que el equipo los revise antes de canjear la oferta."
        ].join("\n");
        window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
    });

    renderOffers();
})();
