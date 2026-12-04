(() => {
  const token = "rk0sb07khCDYIAoa";
  const baseUrl = "https://udify.app";

  window.difyChatbotConfig = { token, baseUrl };

  const embed = document.createElement("script");
  embed.id = token;
  embed.src = `${baseUrl}/embed.min.js`;
  document.head.append(embed);
})();
