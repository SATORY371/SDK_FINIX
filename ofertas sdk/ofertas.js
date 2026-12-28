(() => {
    const whatsappNumber = "51953664980";
    const offerExpiration = "2027-03-31";
    const repairRequirements = "Válida hasta el 31/03/2027. Descuento solo en mano de obra; repuestos y piezas no incluidos. No acumulable con otras promociones y sujeto a evaluación del equipo.";
    const developmentRequirements = "Válida hasta el 31/03/2027. Descuento en el servicio profesional; licencias, dominio, hosting y servicios de terceros no incluidos. No acumulable con otras promociones.";
    // Only the site developer publishes or updates offers in this list.
    const offers = [
        {
            id: "mobile-screen",
            title: "Cambio de pantalla de móvil",
            benefit: "30% de descuento en mano de obra",
            description: "Para el servicio de cambio de pantalla en teléfonos móviles.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "mobile-battery",
            title: "Cambio de batería de móvil",
            benefit: "25% de descuento en mano de obra",
            description: "Para el servicio de reemplazo de batería de teléfonos móviles.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "mobile-board",
            title: "Reparación de placa de móvil",
            benefit: "20% de descuento en mano de obra",
            description: "Para diagnóstico y reparación electrónica de placa base.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "tablet-repair",
            title: "Reparación de tablet",
            benefit: "20% de descuento en mano de obra",
            description: "Para reparaciones de pantalla, batería o centro de carga de tablets.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "laptop-maintenance",
            title: "Mantenimiento preventivo de laptop",
            benefit: "20% de descuento en mano de obra",
            description: "Para limpieza interna y mantenimiento preventivo de laptops.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "laptop-screen",
            title: "Cambio de pantalla de laptop",
            benefit: "15% de descuento en mano de obra",
            description: "Para el servicio de instalación de pantalla compatible.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "desktop-maintenance",
            title: "Mantenimiento y optimización de PC",
            benefit: "15% de descuento en mano de obra",
            description: "Para mantenimiento preventivo, limpieza y optimización de computadoras de escritorio.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "printer-maintenance",
            title: "Mantenimiento de impresora",
            benefit: "10% de descuento en mano de obra",
            description: "Para limpieza de cabezales, mantenimiento y solución de problemas de alimentación de papel.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "copier-maintenance",
            title: "Mantenimiento de fotocopiadora",
            benefit: "2% de descuento en mano de obra",
            description: "Para mantenimiento preventivo y configuración de fotocopiadoras de oficina.",
            requirements: repairRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "web-development",
            title: "Desarrollo web",
            benefit: "20% de descuento en el servicio profesional",
            description: "Para proyectos de páginas web, tiendas online y aplicaciones web.",
            requirements: developmentRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "desktop-development",
            title: "Desarrollo de software de escritorio",
            benefit: "15% de descuento en el servicio profesional",
            description: "Para aplicaciones de escritorio, automatización y optimización de software.",
            requirements: developmentRequirements,
            expiresAt: offerExpiration
        },
        {
            id: "mobile-development",
            title: "Desarrollo de aplicaciones móviles",
            benefit: "20% de descuento en el servicio profesional",
            description: "Para proyectos de aplicaciones iOS, Android y multiplataforma.",
            requirements: developmentRequirements,
            expiresAt: offerExpiration
        }
    ];
    const validationForm = document.querySelector("#validation-form");
    const offersList = document.querySelector("#offers-list");
    const offerSelect = document.querySelector("#validation-offer");
    const offerCount = document.querySelector("#offer-count");
    const validationStatus = document.querySelector("#validation-status");
    const validationSubmit = document.querySelector("#validation-submit");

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

    function formatExpiration(date) {
        const [year, month, day] = date.split("-");
        return `${day}/${month}/${year}`;
    }

    function renderOffers() {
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
            empty.appendChild(createTextElement("p", "", "SDK FINIX publicará aquí las promociones disponibles. Para consultas, contáctanos por WhatsApp."));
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
            card.appendChild(createTextElement("p", "offer-expiration", `Válida hasta ${formatExpiration(offer.expiresAt)}`));

            const actions = document.createElement("div");
            actions.className = "offer-actions";
            const selectButton = document.createElement("button");
            selectButton.className = "button button-primary";
            selectButton.type = "button";
            selectButton.textContent = "Seleccionar esta oferta";
            selectButton.addEventListener("click", () => {
                offerSelect.value = offer.id;
                validationForm.scrollIntoView({ behavior: "smooth", block: "center" });
                validationForm.elements.customerName.focus({ preventScroll: true });
            });
            actions.appendChild(selectButton);
            card.appendChild(actions);
            offersList.appendChild(card);
            offerSelect.add(new Option(offer.title, offer.id));
        });
    }

    validationForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!validationForm.reportValidity()) return;

        const offer = offers.find(item => item.id === offerSelect.value && isOfferActive(item));
        if (!offer) {
            validationStatus.textContent = "Selecciona una oferta vigente para continuar.";
            renderOffers();
            return;
        }

        const formData = new FormData(validationForm);
        const message = [
            "Hola, quiero solicitar esta oferta disponible de SDK FINIX:",
            `Oferta: ${offer.title} (${offer.benefit})`,
            `Nombre: ${formData.get("customerName").trim()}`,
            `Mi WhatsApp: ${formData.get("customerPhone").trim()}`,
            `Requisitos de la oferta: ${offer.requirements}`,
            "Por favor, confirmen las condiciones y disponibilidad de esta oferta."
        ].join("\n");
        window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
    });

    renderOffers();
})();
