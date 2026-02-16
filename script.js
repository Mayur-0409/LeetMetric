document.addEventListener("DOMContentLoaded", function () {
  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");
  const statsContainer = document.querySelector(".stats-container");
  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");
  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");
  const cardStatsContainer = document.querySelector(".stats-card");

  function validateUsername(username) {
    if (username.trim() === "") {
      alert("Username should not be empty");
      return false;
    }

    const regex = /^[a-zA-Z0-9_]{3,20}$/;
    const isMatching = regex.test(username);

    if (!isMatching) {
      alert("Invalid Username");
    }
    return isMatching;
  }

  function calculatePercentage(solved, total) {
    return Math.round((solved / total) * 100);
  }

  async function fetchUserDetails(username) {
    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;

    try {
      searchButton.textContent = "Searching...";
      searchButton.disabled = true;

      statsContainer.style.opacity = "0.5";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to fetch the user details");
      }

      const data = await response.json();
      if (data.status !== "success") {
        statsContainer.innerHTML = `<p>User not found</p>`;
        return;
      }

      if (data.totalSolved === 0) {
        statsContainer.innerHTML = `<p>No solved problems found for this user</p>`;
        return;
      }

      console.log("Logging data: ", data);

      easyLabel.textContent = `${data.easySolved} / ${data.totalEasy}`;
      mediumLabel.textContent = `${data.mediumSolved} / ${data.totalMedium}`;
      hardLabel.textContent = `${data.hardSolved} / ${data.totalHard}`;

      const easyPercent = calculatePercentage(data.easySolved, data.totalEasy);
      const mediumPercent = calculatePercentage(
        data.mediumSolved,
        data.totalMedium,
      );
      const hardPercent = calculatePercentage(data.hardSolved, data.totalHard);

      easyProgressCircle.style.setProperty(
        "--progress-degree",
        `${easyPercent}%`,
      );
      mediumProgressCircle.style.setProperty(
        "--progress-degree",
        `${mediumPercent}%`,
      );
      hardProgressCircle.style.setProperty(
        "--progress-degree",
        `${hardPercent}%`,
      );

      cardStatsContainer.innerHTML = `
  <p><strong>Rank:</strong> ${data.ranking}</p>
  <p><strong>Acceptance Rate:</strong> ${data.acceptanceRate}%</p>
  <p><strong>Total Solved:</strong> ${data.totalSolved}</p>
`;
    } catch (error) {
      statsContainer.innerHTML = `<p> No data Found </p>`;
      console.log("Error: ", error);
    } finally {
      searchButton.textContent = "Search";
      searchButton.disabled = false;
      statsContainer.style.opacity = "1";

    }
  }
  searchButton.addEventListener("click", function () {
    const username = usernameInput.value;
    console.log("Logged User: ", username);

    if (validateUsername(username)) {
      fetchUserDetails(username);
    }
  });
});
