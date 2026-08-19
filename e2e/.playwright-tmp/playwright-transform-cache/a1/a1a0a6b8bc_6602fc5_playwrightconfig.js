"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _test = require("@playwright/test");
var _process$env$BASE_URL;
/**
 * Playwright 全体設定ファイル
 * @see https://playwright.dev/docs/test-configuration
 */
var _default = exports.default = (0, _test.defineConfig)({
  // =========================================================================
  // 1. テスト実行の基本設定
  // =========================================================================

  /** テストファイルが配置されているディレクトリ */
  testDir: './tests',
  /**
   * テストの並列実行設定
   * falseにすることで1つずつ順番に実行します。
   * (初期導入時やデータベースのデータ衝突を防ぐために false に設定しています)
   */
  fullyParallel: false,
  /**
   * test.only の残存チェック
   * CI環境（GitHub Actionsなど）で誤って特定のテストのみ実行する test.only が残っていた場合、
   * ビルド・テストをエラーにして防ぎます。
   */
  forbidOnly: Boolean(process.env.CI),
  /**
   * テスト失敗時の自動リトライ回数
   * ローカル開発時は即座に修正したいため 0 回、CI環境では一時的なネットワークゆらぎ等を考慮して 1 回再試行します。
   */
  retries: process.env.CI ? 1 : 0,
  /**
   * テストを実行するプロセス（Worker）の数
   * CI環境ではリソース制限や動作の安定性を考慮して 1 ワーカーに固定します。
   */
  workers: process.env.CI ? 1 : undefined,
  // =========================================================================
  // 2. レポート・出力設定
  // =========================================================================

  /**
   * テスト結果の出力形式
   * - CI環境: HTMLレポート生成（自動開かない） ＋ GitHub上のAnnotations出力
   * - ローカル環境: コンソールへのリスト表示 ＋ HTMLレポート生成（自動開かない）
   */
  reporter: process.env.CI ? [['html', {
    open: 'never'
  }], ['github']] : [['list'], ['html', {
    open: 'never'
  }]],
  // =========================================================================
  // 3. ブラウザ・テスト実行時の共通ルール (use)
  // =========================================================================

  use: {
    /**
     * テスト対象サイトのベースURL
     * 環境変数 BASE_URL が定義されていればそちらを優先し、未定義なら http://localhost:8080 を使用します。
     * 例: page.goto('/') を実行すると http://localhost:8080/ にアクセスします。
     */
    baseURL: (_process$env$BASE_URL = process.env.BASE_URL) !== null && _process$env$BASE_URL !== void 0 ? _process$env$BASE_URL : 'http://localhost:8080',
    /**
     * トレースログ（詳細な操作・ネットワーク履歴）の取得タイミング
     * 'on-first-retry' : 最初のリトライ時にトレースを保存し、失敗原因の調査を可能にします。
     */
    trace: 'on-first-retry',
    /** スクリーンショットの撮影タイミング（失敗時のみ撮影） */
    screenshot: 'only-on-failure',
    /** 操作動画の録画保存タイミング（失敗時のみ保存） */
    video: 'retain-on-failure',
    /** ボタンクリックや入力などの単一操作のタイムアウト（10秒） */
    actionTimeout: 10000,
    /** ページ遷移・読み込みのタイムアウト（30秒） */
    navigationTimeout: 30000
  },
  // =========================================================================
  // 4. アサーション（検証）設定
  // =========================================================================

  expect: {
    /** expect(...).toBeVisible() などの要素出現・状態検証の待機タイムアウト（10秒） */
    timeout: 10000
  },
  // =========================================================================
  // 5. テスト対象ブラウザ・デバイスの設定 (projects)
  // =========================================================================

  projects: [{
    name: 'chromium',
    use: {
      // パソコン版 Google Chrome の画面サイズや環境を模倣してテストを実行します
      ..._test.devices['Desktop Chrome']
    }
  }]
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdGVzdCIsInJlcXVpcmUiLCJfcHJvY2VzcyRlbnYkQkFTRV9VUkwiLCJfZGVmYXVsdCIsImV4cG9ydHMiLCJkZWZhdWx0IiwiZGVmaW5lQ29uZmlnIiwidGVzdERpciIsImZ1bGx5UGFyYWxsZWwiLCJmb3JiaWRPbmx5IiwiQm9vbGVhbiIsInByb2Nlc3MiLCJlbnYiLCJDSSIsInJldHJpZXMiLCJ3b3JrZXJzIiwidW5kZWZpbmVkIiwicmVwb3J0ZXIiLCJvcGVuIiwidXNlIiwiYmFzZVVSTCIsIkJBU0VfVVJMIiwidHJhY2UiLCJzY3JlZW5zaG90IiwidmlkZW8iLCJhY3Rpb25UaW1lb3V0IiwibmF2aWdhdGlvblRpbWVvdXQiLCJleHBlY3QiLCJ0aW1lb3V0IiwicHJvamVjdHMiLCJuYW1lIiwiZGV2aWNlcyJdLCJzb3VyY2VzIjpbInBsYXl3cmlnaHQuY29uZmlnLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGRlZmluZUNvbmZpZywgZGV2aWNlcyB9IGZyb20gJ0BwbGF5d3JpZ2h0L3Rlc3QnO1xyXG5cclxuLyoqXHJcbiAqIFBsYXl3cmlnaHQg5YWo5L2T6Kit5a6a44OV44Kh44Kk44OrXHJcbiAqIEBzZWUgaHR0cHM6Ly9wbGF5d3JpZ2h0LmRldi9kb2NzL3Rlc3QtY29uZmlndXJhdGlvblxyXG4gKi9cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcclxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgLy8gMS4g44OG44K544OI5a6f6KGM44Gu5Z+65pys6Kit5a6aXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG5cclxuICAvKiog44OG44K544OI44OV44Kh44Kk44Or44GM6YWN572u44GV44KM44Gm44GE44KL44OH44Kj44Os44Kv44OI44OqICovXHJcbiAgdGVzdERpcjogJy4vdGVzdHMnLFxyXG5cclxuICAvKipcclxuICAgKiDjg4bjgrnjg4jjga7kuKbliJflrp/ooYzoqK3lrppcclxuICAgKiBmYWxzZeOBq+OBmeOCi+OBk+OBqOOBpzHjgaTjgZrjgaTpoIbnlarjgavlrp/ooYzjgZfjgb7jgZnjgIJcclxuICAgKiAo5Yid5pyf5bCO5YWl5pmC44KE44OH44O844K/44OZ44O844K544Gu44OH44O844K/6KGd56qB44KS6Ziy44GQ44Gf44KB44GrIGZhbHNlIOOBq+ioreWumuOBl+OBpuOBhOOBvuOBmSlcclxuICAgKi9cclxuICBmdWxseVBhcmFsbGVsOiBmYWxzZSxcclxuXHJcbiAgLyoqXHJcbiAgICogdGVzdC5vbmx5IOOBruaui+WtmOODgeOCp+ODg+OCr1xyXG4gICAqIENJ55Kw5aKD77yIR2l0SHViIEFjdGlvbnPjgarjganvvInjgafoqqTjgaPjgabnibnlrprjga7jg4bjgrnjg4jjga7jgb/lrp/ooYzjgZnjgosgdGVzdC5vbmx5IOOBjOaui+OBo+OBpuOBhOOBn+WgtOWQiOOAgVxyXG4gICAqIOODk+ODq+ODieODu+ODhuOCueODiOOCkuOCqOODqeODvOOBq+OBl+OBpumYsuOBjuOBvuOBmeOAglxyXG4gICAqL1xyXG4gIGZvcmJpZE9ubHk6IEJvb2xlYW4ocHJvY2Vzcy5lbnYuQ0kpLFxyXG5cclxuICAvKipcclxuICAgKiDjg4bjgrnjg4jlpLHmlZfmmYLjga7oh6rli5Xjg6rjg4jjg6njgqTlm57mlbBcclxuICAgKiDjg63jg7zjgqvjg6vplovnmbrmmYLjga/ljbPluqfjgavkv67mraPjgZfjgZ/jgYTjgZ/jgoEgMCDlm57jgIFDSeeSsOWig+OBp+OBr+S4gOaZgueahOOBquODjeODg+ODiOODr+ODvOOCr+OChuOCieOBjuetieOCkuiAg+aFruOBl+OBpiAxIOWbnuWGjeippuihjOOBl+OBvuOBmeOAglxyXG4gICAqL1xyXG4gIHJldHJpZXM6IHByb2Nlc3MuZW52LkNJID8gMSA6IDAsXHJcblxyXG4gIC8qKlxyXG4gICAqIOODhuOCueODiOOCkuWun+ihjOOBmeOCi+ODl+ODreOCu+OCue+8iFdvcmtlcu+8ieOBruaVsFxyXG4gICAqIENJ55Kw5aKD44Gn44Gv44Oq44K944O844K55Yi26ZmQ44KE5YuV5L2c44Gu5a6J5a6a5oCn44KS6ICD5oWu44GX44GmIDEg44Ov44O844Kr44O844Gr5Zu65a6a44GX44G+44GZ44CCXHJcbiAgICovXHJcbiAgd29ya2VyczogcHJvY2Vzcy5lbnYuQ0kgPyAxIDogdW5kZWZpbmVkLFxyXG5cclxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgLy8gMi4g44Os44Od44O844OI44O75Ye65Yqb6Kit5a6aXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG5cclxuICAvKipcclxuICAgKiDjg4bjgrnjg4jntZDmnpzjga7lh7rlipvlvaLlvI9cclxuICAgKiAtIENJ55Kw5aKDOiBIVE1M44Os44Od44O844OI55Sf5oiQ77yI6Ieq5YuV6ZaL44GL44Gq44GE77yJIO+8iyBHaXRIdWLkuIrjga5Bbm5vdGF0aW9uc+WHuuWKm1xyXG4gICAqIC0g44Ot44O844Kr44Or55Kw5aKDOiDjgrPjg7Pjgr3jg7zjg6vjgbjjga7jg6rjgrnjg4jooajnpLog77yLIEhUTUzjg6zjg53jg7zjg4jnlJ/miJDvvIjoh6rli5XplovjgYvjgarjgYTvvIlcclxuICAgKi9cclxuICByZXBvcnRlcjogcHJvY2Vzcy5lbnYuQ0lcclxuICAgID8gW1snaHRtbCcsIHsgb3BlbjogJ25ldmVyJyB9XSwgWydnaXRodWInXV1cclxuICAgIDogW1snbGlzdCddLCBbJ2h0bWwnLCB7IG9wZW46ICduZXZlcicgfV1dLFxyXG5cclxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgLy8gMy4g44OW44Op44Km44K244O744OG44K544OI5a6f6KGM5pmC44Gu5YWx6YCa44Or44O844OrICh1c2UpXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG5cclxuICB1c2U6IHtcclxuICAgIC8qKlxyXG4gICAgICog44OG44K544OI5a++6LGh44K144Kk44OI44Gu44OZ44O844K5VVJMXHJcbiAgICAgKiDnkrDlooPlpInmlbAgQkFTRV9VUkwg44GM5a6a576p44GV44KM44Gm44GE44KM44Gw44Gd44Gh44KJ44KS5YSq5YWI44GX44CB5pyq5a6a576p44Gq44KJIGh0dHA6Ly9sb2NhbGhvc3Q6ODA4MCDjgpLkvb/nlKjjgZfjgb7jgZnjgIJcclxuICAgICAqIOS+izogcGFnZS5nb3RvKCcvJykg44KS5a6f6KGM44GZ44KL44GoIGh0dHA6Ly9sb2NhbGhvc3Q6ODA4MC8g44Gr44Ki44Kv44K744K544GX44G+44GZ44CCXHJcbiAgICAgKi9cclxuICAgIGJhc2VVUkw6IHByb2Nlc3MuZW52LkJBU0VfVVJMID8/ICdodHRwOi8vbG9jYWxob3N0OjgwODAnLFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog44OI44Os44O844K544Ot44Kw77yI6Kmz57Sw44Gq5pON5L2c44O744ON44OD44OI44Ov44O844Kv5bGl5q2077yJ44Gu5Y+W5b6X44K/44Kk44Of44Oz44KwXHJcbiAgICAgKiAnb24tZmlyc3QtcmV0cnknIDog5pyA5Yid44Gu44Oq44OI44Op44Kk5pmC44Gr44OI44Os44O844K544KS5L+d5a2Y44GX44CB5aSx5pWX5Y6f5Zug44Gu6Kq/5p+744KS5Y+v6IO944Gr44GX44G+44GZ44CCXHJcbiAgICAgKi9cclxuICAgIHRyYWNlOiAnb24tZmlyc3QtcmV0cnknLFxyXG5cclxuICAgIC8qKiDjgrnjgq/jg6rjg7zjg7Pjgrfjg6fjg4Pjg4jjga7mkq7lvbHjgr/jgqTjg5/jg7PjgrDvvIjlpLHmlZfmmYLjga7jgb/mkq7lvbHvvIkgKi9cclxuICAgIHNjcmVlbnNob3Q6ICdvbmx5LW9uLWZhaWx1cmUnLFxyXG5cclxuICAgIC8qKiDmk43kvZzli5XnlLvjga7pjLLnlLvkv53lrZjjgr/jgqTjg5/jg7PjgrDvvIjlpLHmlZfmmYLjga7jgb/kv53lrZjvvIkgKi9cclxuICAgIHZpZGVvOiAncmV0YWluLW9uLWZhaWx1cmUnLFxyXG5cclxuICAgIC8qKiDjg5zjgr/jg7Pjgq/jg6rjg4Pjgq/jgoTlhaXlipvjgarjganjga7ljZjkuIDmk43kvZzjga7jgr/jgqTjg6DjgqLjgqbjg4jvvIgxMOenku+8iSAqL1xyXG4gICAgYWN0aW9uVGltZW91dDogMTBfMDAwLFxyXG5cclxuICAgIC8qKiDjg5rjg7zjgrjpgbfnp7vjg7voqq3jgb/ovrzjgb/jga7jgr/jgqTjg6DjgqLjgqbjg4jvvIgzMOenku+8iSAqL1xyXG4gICAgbmF2aWdhdGlvblRpbWVvdXQ6IDMwXzAwMCxcclxuICB9LFxyXG5cclxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgLy8gNC4g44Ki44K144O844K344On44Oz77yI5qSc6Ki877yJ6Kit5a6aXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG5cclxuICBleHBlY3Q6IHtcclxuICAgIC8qKiBleHBlY3QoLi4uKS50b0JlVmlzaWJsZSgpIOOBquOBqeOBruimgee0oOWHuuePvuODu+eKtuaFi+aknOiovOOBruW+heapn+OCv+OCpOODoOOCouOCpuODiO+8iDEw56eS77yJICovXHJcbiAgICB0aW1lb3V0OiAxMF8wMDAsXHJcbiAgfSxcclxuXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gIC8vIDUuIOODhuOCueODiOWvvuixoeODluODqeOCpuOCtuODu+ODh+ODkOOCpOOCueOBruioreWumiAocHJvamVjdHMpXHJcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG5cclxuICBwcm9qZWN0czogW1xyXG4gICAge1xyXG4gICAgICBuYW1lOiAnY2hyb21pdW0nLFxyXG4gICAgICB1c2U6IHtcclxuICAgICAgICAvLyDjg5Hjgr3jgrPjg7PniYggR29vZ2xlIENocm9tZSDjga7nlLvpnaLjgrXjgqTjgrrjgoTnkrDlooPjgpLmqKHlgKPjgZfjgabjg4bjgrnjg4jjgpLlrp/ooYzjgZfjgb7jgZlcclxuICAgICAgICAuLi5kZXZpY2VzWydEZXNrdG9wIENocm9tZSddLFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICBdLFxyXG59KTsiXSwibWFwcGluZ3MiOiI7Ozs7OztBQUFBLElBQUFBLEtBQUEsR0FBQUMsT0FBQTtBQUF5RCxJQUFBQyxxQkFBQTtBQUV6RDtBQUNBO0FBQ0E7QUFDQTtBQUhBLElBQUFDLFFBQUEsR0FBQUMsT0FBQSxDQUFBQyxPQUFBLEdBSWUsSUFBQUMsa0JBQVksRUFBQztFQUMxQjtFQUNBO0VBQ0E7O0VBRUE7RUFDQUMsT0FBTyxFQUFFLFNBQVM7RUFFbEI7QUFDRjtBQUNBO0FBQ0E7QUFDQTtFQUNFQyxhQUFhLEVBQUUsS0FBSztFQUVwQjtBQUNGO0FBQ0E7QUFDQTtBQUNBO0VBQ0VDLFVBQVUsRUFBRUMsT0FBTyxDQUFDQyxPQUFPLENBQUNDLEdBQUcsQ0FBQ0MsRUFBRSxDQUFDO0VBRW5DO0FBQ0Y7QUFDQTtBQUNBO0VBQ0VDLE9BQU8sRUFBRUgsT0FBTyxDQUFDQyxHQUFHLENBQUNDLEVBQUUsR0FBRyxDQUFDLEdBQUcsQ0FBQztFQUUvQjtBQUNGO0FBQ0E7QUFDQTtFQUNFRSxPQUFPLEVBQUVKLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDQyxFQUFFLEdBQUcsQ0FBQyxHQUFHRyxTQUFTO0VBRXZDO0VBQ0E7RUFDQTs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0VBQ0VDLFFBQVEsRUFBRU4sT0FBTyxDQUFDQyxHQUFHLENBQUNDLEVBQUUsR0FDcEIsQ0FBQyxDQUFDLE1BQU0sRUFBRTtJQUFFSyxJQUFJLEVBQUU7RUFBUSxDQUFDLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxDQUFDLEdBQ3pDLENBQUMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE1BQU0sRUFBRTtJQUFFQSxJQUFJLEVBQUU7RUFBUSxDQUFDLENBQUMsQ0FBQztFQUUzQztFQUNBO0VBQ0E7O0VBRUFDLEdBQUcsRUFBRTtJQUNIO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7SUFDSUMsT0FBTyxHQUFBbEIscUJBQUEsR0FBRVMsT0FBTyxDQUFDQyxHQUFHLENBQUNTLFFBQVEsY0FBQW5CLHFCQUFBLGNBQUFBLHFCQUFBLEdBQUksdUJBQXVCO0lBRXhEO0FBQ0o7QUFDQTtBQUNBO0lBQ0lvQixLQUFLLEVBQUUsZ0JBQWdCO0lBRXZCO0lBQ0FDLFVBQVUsRUFBRSxpQkFBaUI7SUFFN0I7SUFDQUMsS0FBSyxFQUFFLG1CQUFtQjtJQUUxQjtJQUNBQyxhQUFhLEVBQUUsS0FBTTtJQUVyQjtJQUNBQyxpQkFBaUIsRUFBRTtFQUNyQixDQUFDO0VBRUQ7RUFDQTtFQUNBOztFQUVBQyxNQUFNLEVBQUU7SUFDTjtJQUNBQyxPQUFPLEVBQUU7RUFDWCxDQUFDO0VBRUQ7RUFDQTtFQUNBOztFQUVBQyxRQUFRLEVBQUUsQ0FDUjtJQUNFQyxJQUFJLEVBQUUsVUFBVTtJQUNoQlgsR0FBRyxFQUFFO01BQ0g7TUFDQSxHQUFHWSxhQUFPLENBQUMsZ0JBQWdCO0lBQzdCO0VBQ0YsQ0FBQztBQUVMLENBQUMsQ0FBQyIsImlnbm9yZUxpc3QiOltdfQ==