
const alarmList = document.getElementById("alarm-list");
const addButton = document.getElementById("add-alarm");

addButton.addEventListener("click", () => {

    const alarmInfo = document.createElement("div");
    alarmInfo.className = "alarm-info";

    alarmInfo.innerHTML = `
        <div class="alarm-content">
            <strong>06:00</strong>
            <div class="voice-options">
                <label class="paw-toggle">
                    <input type="checkbox" checked>
                    <img src="images/paws.png" alt="">
                    <span>なごみ</span>
                </label>
                <label class="paw-toggle">
                    <input type="checkbox" checked>
                    <img src="images/paws.png" alt="">
                    <span>るり</span>
                </label>
            </div>
        </div>
        <label class="alarm-toggle">
            <input type="checkbox" checked>
            <span class="toggle-slider"></span>
        </label>
    `;

    alarmList.appendChild(alarmInfo);

});
