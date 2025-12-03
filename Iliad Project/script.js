// Character data
const characters = {
    "Achilles": { 
        desc: "Achilles is the greatest warrior of the Greeks, unmatched in strength, speed, and skill. Born of the mortal Peleus and the sea goddess Thetis, he is destined for a short but glorious life. His consuming wrath drives much of the Iliad’s conflict, and his struggle between pride, honor, and grief shapes the entire course of the war.", 
        img: "images/achilles.jpg" 
    },
    "Hector": { 
        desc: "Hector is the noble prince of Troy and its strongest defender. Unlike Achilles, he fights not for personal glory but for duty—his love for his family, his city, and his people defines him. He stands as the moral center of the Trojan side and faces his fate with unmatched courage.", 
        img: "images/hector.jpg" 
    },
    "Agamemnon": { 
        desc: "Agamemnon, king of Mycenae, commands the entire Greek coalition. Ambitious and proud, he often clashes with his own warriors—especially Achilles. His decisions, both wise and foolish, shape the direction of the war and expose the fragile nature of leadership and honor.", 
        img: "images/agamemnon.jpg" 
    },
    "Priam": { 
        desc: "Priam is the aged but wise king of Troy, beloved for his compassion and fairness. Despite the heavy burdens of war, he leads with dignity. His heartbreaking journey to Achilles’ tent to beg for Hector’s body is one of the most powerful scenes in ancient literature..", 
        img: "images/priam.jpg" 
    },
    "Helen": { 
        desc: "Helen of Sparta, famed as the most beautiful woman in the world, is the catalyst of the Trojan War. Though often blamed for the conflict, the Iliad portrays her as intelligent, sorrowful, and reflective—aware of her role yet powerless to escape fate.", 
        img: "images/helen.jpg" 
    }
};

// Character popup system
const charLinks = document.querySelectorAll('.char-link');
const charPopup = document.getElementById('char-popup');
const closePopup = document.getElementById('close-popup');
const charName = document.getElementById('char-name');
const charDesc = document.getElementById('char-desc');
const charImg = document.getElementById('char-img');

charLinks.forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const name = this.dataset.name;

        charName.textContent = name;
        charDesc.textContent = characters[name].desc;
        charImg.src = characters[name].img;

        charPopup.style.display = 'block';
    });
});

closePopup.addEventListener('click', () => charPopup.style.display = 'none');


// Timeline popup
const timelineItems = document.querySelectorAll('.timeline li');
const timelinePopup = document.getElementById('timeline-popup');
const timelineDesc = document.getElementById('timeline-desc');
const closeTimelinePopup = document.getElementById('close-timeline-popup');

timelineItems.forEach(item => {
    item.addEventListener('click', () => {
        timelineDesc.textContent = item.dataset.desc;
        timelinePopup.style.display = 'block';
    });
});

closeTimelinePopup.addEventListener('click', () => timelinePopup.style.display = 'none');


// Homer popup
const homerBtn = document.getElementById('homer-btn');
const homerPopup = document.getElementById('homer-popup');
const closeHomerPopup = document.getElementById('close-homer-popup');

homerBtn.addEventListener('click', () => {
    homerPopup.style.display = 'block';
});

closeHomerPopup.addEventListener('click', () => {
    homerPopup.style.display = 'none';
});
