// お知らせをクリックすると本文が開閉する
$(".news-item button").on("click", function () {
  const isOpen = $(this).attr("aria-expanded") === "true";
  $(this).attr("aria-expanded", String(!isOpen));
  $(this).next("p").stop(true, true).slideToggle(200);
});

// images/main-visual.jpg を置くと、写真が表示される
const $visual = $("#main-visual");
const photo = new Image();
photo.onload = () => $visual.prop("hidden", false);
photo.src = $visual.attr("src");

// 今日の営業状況を表示する（日本時間）
function todayMessage(now) {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const month = jst.getUTCMonth() + 1;
  const date = jst.getUTCDate();
  const hour = jst.getUTCHours();
  const newYear = (month === 12 && date === 31) || (month === 1 && date <= 3); // 年末年始
  if (newYear) return "本日はお休みです（年末年始）";
  if (jst.getUTCDay() === 3) return "本日はお休みです（水曜定休）";
  if (hour < 10) return "本日は10:00から営業します";
  if (hour < 18) return "ただいま営業中です（18:00まで）";
  return "本日の営業は終了しました";
}
$("#today").text(todayMessage(new Date()));
