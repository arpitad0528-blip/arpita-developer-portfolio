
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #fffafa;
    color: #333;
    line-height: 1.7;
}

header {
    padding: 20px 8%;
    background: white;
    position: sticky;
    top: 0;
    z-index: 10;
    box-shadow: 0 2px 10px #0000000a;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: #c47791;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 25px;
}

nav a {
    text-decoration: none;
    color: #333;
}

nav a:hover {
    color: #c47791;
}

.hero {
    min-height: 85vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 40px 20px;
    background: #f9edf1;
}

.intro {
    letter-spacing: 4px;
    color: #b36d87;
}

.hero h1 {
    font-size: 55px;
    color: #333;
}

.hero h2 {
    color: #bd7891;
    margin-bottom: 15px;
}

.hero p {
    max-width: 550px;
}

.btn {
    display: inline-block;
    margin-top: 25px;
    padding: 12px 25px;
    background: #bd7891;
    color: white;
    text-decoration: none;
    border-radius: 5px;
}

section:not(.hero) {
    padding: 75px 10%;
    text-align: center;
}

section h2 {
    margin-bottom: 25px;
    color: #bd7891;
}

#about p {
    max-width: 750px;
    margin: auto;
}

.skills-container {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
}

.skills-container div {
    background: white;
    border: 1px solid #e8cbd5;
    padding: 15px 30px;
    border-radius: 8px;
}

.project-card {
    background: white;
    max-width: 450px;
    padding: 30px;
    margin: auto;
    border-radius: 12px;
    box-shadow: 0 5px 20px #0000000a;
}

.project-card span {
    color: #bd7891;
}

.coming-soon {
    margin-top: 20px;
}

#contact {
    background: #f9edf1;
}

footer {
    text-align: center;
    padding: 20px;
    background: #333;
    color: white;
}

@media (max-width: 600px) {
    nav {
        flex-direction: column;
        gap: 15px;
    }

    nav ul {
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .hero h1 {
        font-size: 38px;
    }
}
