/* Base */
:root{
    --card - bg: rgba(255, 255, 255, 0.95);
    --accent: #6a1b9a;
    --text: #2f0200;
}
* { box- sizing: border - box}
html, body{ height: 100 %}
body {
    font - family: 'Poppins', sans - serif;
    margin: 0;
    padding: 0;
    background - image: url('../IMAGES/Tanauan-City-College.jpg');
    background - size: cover;
    background - position: center;
    background - repeat: no - repeat;
    color: #000;
    -webkit - font - smoothing: antialiased;
}

/* Background blur overlay — avoid heavy blur on low-powered devices */
.background - blur{
    background - image: url('../IMAGES/Tanauan-City-College.jpg');
    background - size: cover;
    background - position: center;
    position: fixed;
    inset: 0;
    z - index: -1;
    filter: blur(8px);
    transform: scale(1.02);
    pointer - events: none;
}

/* Respect reduced motion */
@media(prefers - reduced - motion: reduce) {
    .background - blur{ filter: none; transform: none }
    .detail - page{ transition: none }
}

/* Header */
header{
    text - align: center;
    font - size: x - large;
    font - family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans - serif;
    padding: 3rem 1rem;
    background - image: url('../IMAGES/HIRAYA.jpg');
    background - size: cover;
    background - position: center;
    background - repeat: no - repeat;
    color: var(--text);
}

/* Content cards */
.introduction, .detail - page{
    max - width: 1100px;
    margin: 1rem auto;
    padding: 1.25rem;
    background: var(--card - bg);
    border - radius: 10px;
}

/* Sections grid */
.section{
    display: grid;
    grid - template - columns: 1fr 2fr;
    gap: 1.25rem;
    padding: 1.25rem;
    align - items: center;
    border - bottom: 1px solid #ddd;
    cursor: pointer;
    background: transparent;
    transition: background 0.15s ease;
}
.section: focus, .section:hover{ background: rgba(255, 255, 255, 0.6); outline: none }
.section img{ width: 100 %; max - width: 400px; border - radius: 8px; object - fit: cover }

/* Detail page animation */
.detail - page{ display: none; opacity: 0; transform: translateY(30px); transition:opacity .35s ease, transform .35s ease }
.detail - page.show{ display: block; opacity: 1; transform: none }

/* Forms */
form input, form button{
    display: block;
    width: 100 %;
    margin: 0.5rem 0;
    padding: 0.6rem;
    font - size: 1rem;
    border - radius: 5px;
    border: 1px solid #ccc;
}
form button{ background: var(--accent); color: #fff; border: none; cursor: pointer }

/* Slideshow */
.slideshow{
    position: relative;
    width: 100 %;
    height: 300px;
    overflow: hidden;
    margin - top: 1rem;
    border - radius: 10px;
}
.slideshow img{
    position: absolute;
    inset: 0;
    width: 100 %;
    height: 100 %;
    object - fit: cover;
    opacity: 0;
    transition:opacity 1s ease -in -out;
}
.slideshow img.active{ opacity: 1 }

/* Responsive */
@media(max - width: 768px) {
    .section{ grid - template - columns: 1fr; text - align: center }
}

/* Utility: visually-hidden for labels */
.visually - hidden{
    position: absolute!important;
    height: 1px; width: 1px;
    overflow: hidden; clip: rect(1px, 1px, 1px, 1px);
    white - space: nowrap; border: 0; padding: 0; margin: -1px;
}