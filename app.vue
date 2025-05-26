<template>
  <NuxtRouteAnnouncer />

  <div :class="$style.intro">
      <div :class="$style.showcase">
        <div :class="$style.showcase__human">
            <img src="~/assets/images/hendrik.png" alt="Hendrik Portrait">
        </div>
        <div :class="$style.showcase__text">
            <h1>Hi there!</h1>
            <p>I'm Hendrik.<br>Developer, Founder and Tech-Enthusiast.</p>
            <p>Check out my companies:</p>
            <ul>
              <li><a href="https://matters.dev" target="_blank">matters.dev GbR</a></li>
              <li><a href="https://stafftastic.com" target="_blank">stafftastic GmbH</a></li>
            </ul>
        </div>
    </div>

    <div :class="$style.social">
        <a href="https://linkedin.com/in/hendrik-heil" target="_blank">LinkedIn</a>
        <a href="mailto:hendrik@ciidyr.com" target="_blank">E-Mail</a>
    </div>
  </div>
</template>

<style module>
.intro {
  background-color: #102133;
  color: #fefefe;
}

.showcase {
  font-weight: 600;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}
.showcase__human img {
    max-width: 100%;
    flex: 1;
}
.showcase__text {
  padding: 2rem;
  display: flex;
  gap: 30px;
  flex-direction: column;
}
.showcase__text h1 {
    font-size: 60px;
    font-weight: 700;
}
.showcase__text p {
    font-size: 40px;
}
.showcase__text a {
    font-size: 30px;
    color: #f0cb4c;
    text-decoration: none;
    font-weight: 500;
}
.showcase__text ul {
  display: flex;
  gap: 15px;
}
.showcase__text li {
  display: inline;
}

.social {
    position: fixed;
    bottom: 20px;
    right: 20px;
    display: flex;
    gap: 10px;
}
.social a {
    color: #fff;
    text-decoration: none;
}
</style>
