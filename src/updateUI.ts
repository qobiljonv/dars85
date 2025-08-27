import type { User } from "./interfase";

const name = document.getElementById("name")!;
const userName = document.getElementById("userName")!;
const updated_at = document.getElementById("updated_at")!;
const public_repos = document.querySelector(".public_repos")!;
const followers = document.querySelector(".followers")!;
const following = document.querySelector(".following")!;
const locationEl = document.getElementById("profile__location")!;
const blogEl = document.getElementById("profile__blog")!;
const twitterEl = document.getElementById("profile__twitter")!;
const companyEl = document.getElementById("profile__company")!;
const bioEl = document.querySelector(".content__text")!;
const avatar_url = document.querySelector(".octocat__img") as HTMLImageElement;

export const updateUI = (user: User) => {
  name.textContent = user.name;
  userName.textContent = user.login;
  updated_at.textContent = user.updated_at;
  public_repos.textContent = `${user.public_repos}`;
  followers.textContent = `${user.followers}`;
  following.textContent = `${user.following}`;
  avatar_url.setAttribute("src", user.avatar_url);

  if (user.location) {
    locationEl.textContent = user.location;
  } else {
    locationEl.textContent = "Not Available";
  }

  if (user.twitter_username) {
    twitterEl.textContent = `${user.twitter_username}`;
  } else {
    twitterEl.textContent = "Not Available";
  }

  if (user.blog) {
    blogEl.textContent = user.blog;
  } else {
    blogEl.textContent = "Not Available";
  }

  if (user.company) {
    companyEl.textContent = user.company;
  } else {
    companyEl.textContent = "Not Available";
  }

  if (user.bio) {
    bioEl.textContent = user.bio;
  } else {
    bioEl.textContent = "This profile has no bio";
  }
};

// const name = document.querySelector("name")!;
// const userName = document.querySelector("userName")!;
// const location = document.querySelector("location")!;
