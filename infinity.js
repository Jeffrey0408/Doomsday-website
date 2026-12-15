const characters = [
    {
        id: "ironman",
        firstName: "Iron",
        lastName: "Man",
        color: "#c62929",
        layout: "right",
        nextSaga: false,

        description: `
            <p><strong>Iron Man (Tony Stark)</strong> begins his journey as a
            <strong>billionaire weapons manufacturer</strong> who builds a
            powerful armored suit after being kidnapped. Realizing the
            consequences of his own weapons, he becomes a superhero and
            a founding member of <strong>the Avengers.</strong></p>

            <p>Throughout the Infinity Saga, Tony struggles with the
            responsibility of <strong>protecting humanity.</strong>
            His fear of future threats leads to the creation of
            <strong>Ultron</strong> and eventually causes a conflict
            with <strong>Captain America,</strong> dividing the Avengers.
            He also becomes a mentor to <strong>Peter Parker.</strong></p>

            <p>After failing to stop <strong>Thanos</strong> from wiping
            out half of all life, Tony settles down and starts a
            <strong>family.</strong> Five years later, he helps the Avengers
            develop time travel to reverse Thanos' actions.
            In <strong><em>Avengers: Endgame,</em></strong> Tony sacrifices
            his own life by using the <strong>Infinity Stones</strong>
            to defeat Thanos and his army, saving the universe and
            bringing his journey to an end.</p>
        `
    },

    {
        id: "captain",
        firstName: "Captain",
        lastName: "America",
        color: "#1414d9",
        layout: "right",
        nextSaga: true,

        description: `
            <p><strong>Steve Rogers,</strong> a young man determined to
            serve his country during World War II, becomes
            <strong>Captain America</strong> after receiving the
            <strong>Super Soldier Serum.</strong> After sacrificing himself
            to stop HYDRA, he remains frozen in ice for nearly 70 years.
            Upon awakening in the modern world, he joins
            <strong>the Avengers.</strong></p>

            <p>His disagreement with Tony Stark over the
            <strong>Sokovia Accords</strong> divides the Avengers,
            forcing Steve to become a fugitive. He eventually reunites
            with the team to fight <strong>Thanos,</strong> but fails
            to prevent the Snap.</p>

            <p>Five years later, Steve helps reverse the Snap through
            <strong>time travel</strong> and participates in the final
            battle against Thanos, where he proves worthy of wielding
            <strong>Mjolnir.</strong> After returning the Infinity Stones
            to their original timelines, he chooses to remain in the past
            to live a life with Peggy Carter. He eventually returns as
            an elderly man and passes his shield to
            <strong>Sam Wilson,</strong> choosing him as his successor.</p>
        `
    },

    {
        id: "thor",
        firstName: "Thor",
        lastName: "Odinson",
        color: "#c62929",
        layout: "left",
        nextSaga: true,

        description: `
            <p><strong>Thor, the God of Thunder</strong> and heir to the
            throne of Asgard, is banished to Earth by his father, Odin,
            because of his arrogance and recklessness. There, he learns
            humility, regains his powers and eventually joins
            <strong>the Avengers</strong> to stop his brother Loki.</p>

            <p>Throughout his journey, Thor faces several personal losses,
            including the deaths of his mother and father. His sister
            <strong>Hela</strong> returns and destroys his hammer, Mjolnir.
            To defeat her, Thor unleashes <strong>Ragnarok,</strong>
            destroying Asgard and becoming the leader of its surviving people.</p>

            <p>When Thanos attacks the Asgardian refugee ship, he kills
            Loki and Heimdall. Seeking revenge, Thor forges
            <strong>Stormbreaker,</strong> but fails to prevent Thanos
            from wiping out half of all life.</p>

            <p>Overwhelmed by guilt and grief, Thor falls into depression.
            Five years later, he rejoins the Avengers to reverse the Snap.
            After their victory, he hands the leadership of New Asgard
            to Valkyrie and joins the
            <strong>Guardians of the Galaxy.</strong></p>
        `
    },

    {
        id: "loki",
        firstName: "Loki",
        lastName: "Laufeyson",
        color: "#009b3a",
        layout: "right",
        nextSaga: true,

        description: `
            <p><strong>Loki,</strong> the adopted son of Odin and brother
            of Thor, discovers his true identity as a
            <strong>Frost Giant.</strong> Feeling betrayed, he attempts
            to seize the throne of Asgard and later invades Earth
            with the help of Thanos, but is defeated by the Avengers.</p>

            <p>After his mother's death, Loki joins Thor against the
            Dark Elves, <strong>fakes his own death</strong> and secretly
            takes Odin's place as ruler of Asgard.</p>

            <p>During Ragnarok, Loki reunites with Thor and helps save
            the Asgardian people. However, when Thanos attacks their
            refugee ship, Loki is killed while attempting to protect
            his brother.</p>

            <p>During the Avengers' <strong>Time Heist</strong> in
            Avengers: Endgame, an alternate version of Loki from 2012
            escapes with the Tesseract, setting up his story in the
            <strong>Multiverse Saga.</strong></p>
        `
    },

    {
        id: "strange",
        firstName: "Stephen",
        lastName: "Strange",
        cardFirstName: "Doctor",
        color: "#009b3a",
        layout: "right",
        nextSaga: true,

        description: `
            <p><strong>Stephen Strange,</strong> a brilliant but arrogant
            neurosurgeon, severely damages his hands in a car accident.
            Seeking a cure, he travels to <strong>Kamar-Taj,</strong>
            where he learns the mystic arts and becomes a powerful sorcerer.</p>

            <p>After the death of the Ancient One, Strange uses the
            <strong>Time Stone</strong> to defeat Dormammu and becomes
            the protector of the New York Sanctum.</p>

            <p>When Thanos threatens the universe, Strange explores over
            <strong>14 million possible futures</strong> and discovers
            only one in which they succeed. He surrenders the Time Stone
            to save Tony Stark before disappearing in the Snap.</p>

            <p>Five years later, Strange returns and reunites Earth's
            heroes for the final battle against Thanos. He guides Tony
            towards the only victorious outcome, leading to
            <strong>Tony's ultimate sacrifice.</strong></p>
        `
    },

    {
        id: "wanda",
        firstName: "Scarlet",
        lastName: "Witch",
        color: "#c62929",
        layout: "left",
        nextSaga: true,

        description: `
            <p><strong>Wanda Maximoff</strong> and her twin brother,
            Pietro, gain extraordinary abilities through HYDRA
            experiments involving the <strong>Mind Stone.</strong>
            Initially seeking revenge against Tony Stark, they join
            Ultron but eventually turn against him. After Pietro
            sacrifices himself during the Battle of Sokovia,
            Wanda joins the Avengers.</p>

            <p>Following the conflict over the Sokovia Accords,
            Wanda sides with Captain America and develops a
            <strong>romantic relationship with Vision.</strong></p>

            <p>When Thanos seeks the Infinity Stones, Wanda is forced
            to sacrifice Vision to destroy the Mind Stone. However,
            Thanos reverses time, kills Vision and completes the
            Infinity Gauntlet, causing Wanda to disappear in the Snap.</p>

            <p>Five years later, Wanda returns and nearly defeats
            Thanos single-handedly. Despite their victory, she remains
            devastated by the loss of Vision, setting the stage for
            her transformation into the <strong>Scarlet Witch.</strong></p>
        `
    }
];


/* ELEMENTEN OPHALEN */

const page = document.getElementById("saga-page");
const background = document.getElementById("background");
const characterImage = document.getElementById("character-image");
const characterTitle = document.getElementById("character-title");
const characterDescription = document.getElementById("character-description");
const characterList = document.getElementById("character-list");
const nextSaga = document.getElementById("next-saga");


/* PERSONAGELIJST MAKEN */

characters.forEach((character, index) => {

    const button = document.createElement("button");

    button.className = "character-card";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");

    button.style.setProperty(
        "--character-color",
        character.color
    );

    button.innerHTML = `
        <img src="images/${character.id}-card.png" alt="">

        <div class="card-title">
            <span>${character.cardFirstName || character.firstName}</span>
            ${character.lastName}
        </div>
    `;

    button.addEventListener("click", () => {
        selectCharacter(index);
    });

    characterList.appendChild(button);

});


/* PERSONAGE VERANDEREN */

function selectCharacter(index) {

    const character = characters[index];

    background.style.backgroundImage =
        `url("images/${character.id}-bg.png")`;

    characterImage.src =
        `images/${character.id}.png`;

    characterImage.alt =
        `${character.firstName} ${character.lastName}`;

    page.style.setProperty(
        "--accent",
        character.color
    );

    page.classList.toggle(
        "character-left",
        character.layout === "left"
    );

    const lineBreak =
        character.id === "ironman" ? " " : "<br>";

    characterTitle.innerHTML = `
        <span>${character.firstName}</span>${lineBreak}${character.lastName}
    `;

    characterDescription.innerHTML =
        character.description;

    nextSaga.hidden = !character.nextSaga;

    document.querySelectorAll(".character-card")
        .forEach((card, cardIndex) => {

            const selected = cardIndex === index;

            card.classList.toggle("active", selected);
            card.setAttribute("aria-pressed", String(selected));

        });

}


/* BEGIN MET IRON MAN */

selectCharacter(0);