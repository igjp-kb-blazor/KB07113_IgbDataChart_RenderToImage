# DataChartを画像ファイルとして保存する

Ignite UI for Blazor の IgbDataChart を画像に変換して、ファイルとしてダウンロードするサンプルです。
IgbDataChart が描画する要素 (`igc-data-chart`) は、JavaScript の `renderToImage()` メソッドで画像 (img 要素) に変換できます。
このサンプルでは、Download ボタンのクリックで Blazor から JavaScript の関数を呼び出し、得られた画像を FileSaver.js の `saveAs()` でファイルとして保存します。

詳しい解説は、KB 記事「[DataChartを画像ファイルとして保存する](https://kb.jp.infragistics.com/?p=7113)」を参照してください。

## ポイント

- [App.razor](App.razor): 棒グラフの `IgbDataChart` と Download ボタンを配置し、ボタンのクリックで JavaScript モジュールの関数を呼び出します。
- [App.razor.js](App.razor.js): `renderChartToImage` 関数で、チャートの `renderToImage()` を呼び出し、FileSaver.js の `saveAs()` で `chartImg.jpg` として保存します。元の記事のコードのままです。
- [wwwroot/index.html](wwwroot/index.html): FileSaver.js を CDN から読み込んでいます。

## 実行方法

.NET SDK が必要です (`DataChartToImage.csproj` のターゲットフレームワークは net11.0)。以下のコマンドで実行できます。

```powershell
dotnet run
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
