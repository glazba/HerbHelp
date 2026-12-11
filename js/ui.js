//* Reusable UI component and HTML rendering functions


//! SECURITY HELPERS

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot; ",
            "'": "&#39;"
        })[character]
    );
}


function sanitizeImageUrl(url) {

    try {
        const parsedUrl = new URL(url, window.location.origin);

        if (
            parsedUrl.protocol !== "http:" &&
            parsedUrl.protocol !== "https:"
        ) {
            return "";
        }

        return parsedUrl.href;

    } catch (error) {
        return "";
    }
}


function isValidId(id) {
    return Number.isSafeInteger(Number(id)) &&
        Number(id) > 0;
}


//! HERB CARDS

function createHerbCard(herb) {

    if (!isValidId(herb.id)) {
        console.warn("Invalid herb ID:", herb.id);
        return "";
    }

    const imageUrl = sanitizeImageUrl(herb.image);

    return `
        <article class="herb-card">

            <a href="herb.html?id=${Number(herb.id)}">

                <img 
                    src="${escapeHTML(imageUrl)}" 
                    alt="${escapeHTML(herb.name)}"
                >

                <div class="herb-content">
                    <h3>${escapeHTML(herb.name)}</h3>
                    <p>${escapeHTML(herb.description)}</p>
                
                </div>
            </a>
        </article>
    `;
}


//! SYMPTOM COMPONENTS

function createPopularSymptomBtn(symptom) {
    return `
        <button class="symptom-btn" type="button">
            ${escapeHTML(symptom)}
        </button>
    `;
}

function createSymptomCard(symptomData) {
    const herbsList =
        symptomData.herbsToUse
            .map((herb) => {

                if (!isValidId(herb.id)) {
                    console.warn("Invalid herb ID:", herb.id);
                    return "";
                }

                return `
                    <li>
                        <a href="herb.html?id=${Number(herb.id)}">
                            ${escapeHTML(herb.name)}
                        </a>
                    </li>
                `;
            })
            .join("");

    return `
        <article class="symptom-card">
            <h2>${escapeHTML(capitalize(symptomData.name))}</h2>
            <ol>${herbsList}</ol>
        </article>
    `;
}


//! ARTICLE CARDS

function createArticleCard(article) {

    if (!isValidId(article.id)) {
        console.warn("Invalid article ID:", article.id);
        return "";
    }

    return `
        <article class="herb-card">
            <a href="article.html?id=${Number(article.id)}">
                <div class="herb-content">
                    <h3>${escapeHTML(article.title)}</h3>
                    <p>${escapeHTML(article.description)}</p>
                </div>
            </a>
        </article>
    `;
}


//! ERROR HANDLING

function showError(errorElement, message, contentElement = null) {

    errorElement.textContent = message;

    errorElement.hidden = false;

    if (contentElement) {
        contentElement.hidden = true;
    }
}
