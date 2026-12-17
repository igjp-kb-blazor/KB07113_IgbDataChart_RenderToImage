export function renderChartToImage() {
    var chart = document.getElementsByClassName("ig-data-chart igc-data-chart")[0];
    var image = chart.renderToImage(500, 500);
    saveAs(image.src, "chartImg.jpg");
}
