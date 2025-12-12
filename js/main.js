/**
 * ------------------------------------------------------------------------------------------
 *
 * プログラミング基礎 課題
 *
 * ブラウザ上で動く、時間の概念を表現するプログラムを、Javascript と PixiJS を使って作ってください。
 * 制作においては、以下の要件を厳守してください。
 * 1. パソコンから取得した正確な時間を使って、時間の概念を表現していること。
 * 2. PixiJS を使って、画面上に何らかのビジュアル表現がされていること。
 * 3. プログラムコードは、授業で配布されたサンプルコード(これ)をベースにしていること。
 * 4. プログラムコード内に、コメントが適切に記述されていること。
 * 5. PixiJS のステージサイズは 300x300 ピクセルであること。
 * 6. 開発の際にAIアシスタントに指示したプロンプトを全て提出すること。
 * 最終回の授業が始まる前までに提出してください。
 *
 * ------------------------------------------------------------------------------------------
 *
 * この授業では JavaScript という言語を使ってプログラムを書きます。
 * 現在のWebブラウザで動いているとてもメジャーな言語です。
 *
 * JavaScript については過去のバージョンだと書き方が異なりますので、
 * この授業ではES6という書き方を基準に進めます。
 * ググっても違いがわからないので、以下の2つのサイトを参考にするといいですよ。
 * https://jsprimer.net/
 * https://ja.javascript.info/
 *
 * ------------------------------------------------------------------------------------------
 *
 * 今回は画面の描画に Pixi.js というライブラリを使用します。
 * https://www.pixijs.com/
 * HTML5 の Canvas タグの中に、アニメーションができる絵を
 * 簡単に描くためのライブラリです。
 * 今回の授業では、Pixijsのバージョン7.xを使います。
 * 最新は8ですが、ちょっと概念的に難しくなっているところがあるので、まずは7.xで進めます。
 * このため、閲覧するドキュメントは7.xのものを参照してください。
 *
 * Pixiのサンプルはここにたくさんあります。
 * https://pixijs.com/7.x/examples
 *
 * 一応、チュートリアル
 * https://pixijs.com/7.x/tutorials
 *
 * ------------------------------------------------------------------------------------------
 *
 * また、プログラムを書くときには「Visual Studio Code」という開発環境を使います。
 * おそらく世界中で一番使われている開発環境です。
 *
 * また、今回の授業からは積極的にAIを活用してプログラミングするための環境整備を行います。
 * そこで、皆さんには追加で、開発の際にAIアシスタントに指示したプロンプトを全て提出してもらいます。
 * テキストファイルにまとめて、プログラムコードと一緒に提出してください。
 *
 * ------------------------------------------------------------------------------------------
 */

/**
 * [おさらい]プログラムが動いているか確認するために、デバッガーに
 * メッセージを出す方法は↓これ
 */
console.log('デバッガーに文字を出す方法ですよ')

/**
 * [おさらい]変数を宣言する
 * 変数の説明はここを参照
 * https://jsprimer.net/basic/variables/#variable-and-declaration
 */
let samplevars = 'サンプルの変数だよ'
console.log(samplevars)

/**
 * [おさらい]アロー関数式を宣言して実行してみる
 * 関数の説明はここを参照
 * https://jsprimer.net/basic/function-declaration/#function-and-declaration
 *
 */
let sampleFuncA = () => {
  //ここにプログラムを書く
  console.log('アロー関数式が実行されるよ!')
}
//ここで関数を実行している
sampleFuncA()

/**
 * 関数の引数
 *
 * 関数は単に実行する時に、実行時に使える値(引数)を渡すことができます
 * 複数渡すときにはカンマで区切って設定します。
 *
 * 引数の説明はここを参照
 * https://jsprimer.net/basic/function-declaration/#function-arguments
 *
 */
let sampleFuncB = (param1, param2) => {
  console.log('実行時に渡された引数は ' + param1 + ' と ' + param2 + ' です')
  let param3 = param1 + param2
  console.log('引数を足し合わせた結果は ' + param3 + ' です')
}
//引数付きで関数を実行
sampleFuncB(1, 2) //実行する引数を書き換えてみよう

/**
 * 関数の戻り値、返り値
 *
 * 関数は単に実行するだけではなくて、実行した結果を取り出すことができます
 * 以下の例では、引数に1を加えて戻します。
 *
 */
let sampleFuncC = (param) => {
  return param + 100 //return される式を変えて、関数の戻り値(返り値)を確認しよう
}
//関数を実行して戻り値(返り値)を取得
let result = sampleFuncC(200) //引数を変えて、関数の戻り値(返り値)を確認しよう
console.log('sampleFuncC の実行結果は ' + result + 'です')

/************************************************
 *
 * ここからが実際のプログラムを書く所ですよ
 *
 * 1. 最初に変数を宣言する
 * 2. 関数「init」の中に、初期設定として画面に登場するものを記述する
 * 3. 関数「loop」の中に、1フレームごとに実行する動作を記述する
 *
 */

// PixiJSを使ったアプリ自体の入れ物を宣言します。
let app

// 画面に四角を描くので、その入れ物を2つ宣言します。
let rect1
let rect2
let rect3

//オブジェクトを入れる配列を宣言します
let objects = []

//　画像をロードするための変数を宣言します
let loader

//文字を表示するための変数を宣言します
let textSample

/************************************************
 *
 * 4回目の授業では、以下のことをやります。
 * 1.複数画像の読み込み
 * 2.条件による画像表示の切り替え
 * 3.マウス操作によるインタラクション
 * 4.質問対応
 *
 */

/************************************************
 *
 * PIXIを初期化するところ。
 *
 */
let init = () => {
  //PIXIアプリを作るよ(ここは触らなくていいですが、背景色くらいはいじるかもしれない)
  app = new PIXI.Application({
    width: 300,
    height: 300,
    backgroundColor: 0x1099bb,
    resolution: window.devicePixelRatio || 1,
  })
  document.body.appendChild(app.view)

  // init関数のここまでの記述は触らなくてよいです。
  // ここから下に、画面に表示したいものを描いていきましょう！

  /*
  //四角形を3つ描く場合
  rect1 = new PIXI.Graphics()
  rect1.beginFill(0xbbaf10)
  rect1.drawRect(-50, -200, 100, 200)
  rect1.x = 150
  rect1.y = 150
  rect1.endFill()
  rect1.alpha = 0.8
  app.stage.addChild(rect1)

  rect2 = new PIXI.Graphics()
  rect2.beginFill(0xbb8080)
  rect2.drawRect(-50, -150, 100, 150)
  rect2.x = 150
  rect2.y = 150
  rect2.endFill()
  rect2.alpha = 0.8
  app.stage.addChild(rect2)

  rect3 = new PIXI.Graphics()
  rect3.beginFill(0x80bb80)
  rect3.drawRect(-25, -100, 50, 100)
  rect3.x = 150
  rect3.y = 150
  rect3.endFill()
  rect3.alpha = 0.8
  app.stage.addChild(rect3)
  */

  /*
  //丸のオブジェクトを10個描画する場合
  for (let i = 0; i < 10; i++) {
    let circle = new PIXI.Graphics()
    circle.beginFill(0xffffff * Math.random())
    circle.drawCircle(0, 0, 10 + Math.random() * 20)
    circle.x = Math.random() * app.screen.width
    circle.y = Math.random() * app.screen.height
    circle.endFill()
    app.stage.addChild(circle)

    //配列にオブジェクトを追加しておく
    objects.push(circle)
    // [circle, circle, circle, ...] のような配列ができる
  }
  */

  /*画像をロードします。まず最初に textureを作ります
  *let texture = PIXI.Texture.from('./img/ahiru.png')
  loader = new PIXI.Sprite(texture)
  loader.x = 150
  loader.y = 150
  // loader.anchor.set(0.5)
  app.stage.addChild(loader)
  */

  //ニキシー管でできた時計を描画するための関数

  //背景を全体に描画する。
  //カラーを時間帯に合わせて朝、昼、夜と変化させられる様にしておく
  let background = new PIXI.Graphics()
  background.beginFill(0x000000) //黒で初期化
  background.drawRect(0, 0, app.screen.width, app.screen.height)
  background.endFill()
  app.stage.addChild(background)

  //ニキシー管時計が乗る土台を描画する、関数はnixie_baseとする
  //色を機の様な茶色にする
  let nixie_base = new PIXI.Graphics()
  nixie_base.beginFill(0x8b4513)
  nixie_base.lineStyle(4, 0x5a2d0c, 1)
  nixie_base.drawRoundedRect(10, 270, 280, 100, 15)
  nixie_base.endFill()
  app.stage.addChild(nixie_base)

  //左側に木の木目を複数の曲線で表現する
  let wood_lines_left = new PIXI.Graphics()
  wood_lines_left.lineStyle(2, 0x6f4e37, 1)
  for (let i = 0; i < 5; i++) {
    let startY = 280 + i * 15
    let endY = 350 + i * 10
    wood_lines_left.moveTo(10, startY)
    wood_lines_left.bezierCurveTo(100, startY - 20, 200, endY + 20, 290, endY)
  }
  app.stage.addChild(wood_lines_left)

  //nixie_base右側にも木の木目を複数の曲線で表現する
  let wood_lines_right = new PIXI.Graphics()
  wood_lines_right.lineStyle(2, 0x6f4e37, 1)
  for (let i = 0; i < 5; i++) {
    let startY = 280 + i * 15
    let endY = 350 + i * 10
    wood_lines_right.moveTo(290, startY)
    wood_lines_right.bezierCurveTo(200, startY - 20, 100, endY + 20, 10, endY)
  }
  app.stage.addChild(wood_lines_right)

  //土台を複数のrect_nixieで描画する
  for (let i = 0; i < 6; i++) {
    let rect_nixie = new PIXI.Graphics()
    rect_nixie.beginFill(0x222222)
    rect_nixie.lineStyle(2, 0x444444, 1)
    rect_nixie.drawRoundedRect(0, 0, 40, 80, 10)
    rect_nixie.x = 20 + i * 45
    rect_nixie.y = 200
    rect_nixie.endFill()
    app.stage.addChild(rect_nixie)

    //配列にオブジェクトを追加しておく
    objects.push(rect_nixie)
  }

  //ニキシー管時計の数字部分を描画
  //rect_nixieの六つの丸長方形それぞれの中に数字を描画
  let nixie_numbers = []
  for (let i = 0; i < 6; i++) {
    let number = new PIXI.Text('0', {
      fontFamily: 'Digital-7, monospace',
      fontSize: 48,
      fill: 0xff6600,
      align: 'center',
    })
    number.x = 27.8 + i * 45
    number.y = 222
    app.stage.addChild(number)
    nixie_numbers.push(number)
  }

  //数字(nixie_glow_numbers)を同様に描画し、ブラーフィルターをX,Y方向に加えて輝かせる。
  let nixie_glow_numbers = []
  for (let i = 0; i < 6; i++) {
    let glow_number = new PIXI.Text('0', {
      fontFamily: 'Digital-7, monospace',
      fontSize: 48,
      fill: 0xffaa33,
      align: 'center',
    })
    glow_number.x = 27.5 + i * 45
    glow_number.y = 222

    //ブラーフィルターをX,Y方向に加える
    let blurFilter = new PIXI.filters.BlurFilter()
    blurFilter.blurX = 4
    blurFilter.blurY = 10
    glow_number.filters = [blurFilter]

    app.stage.addChild(glow_number)
    nixie_glow_numbers.push(glow_number)
  }


  //時計が入る土台のガラス部分を半透明の図形で描画する
  //rect_nixieの六つの丸長方形それぞれの枠線内がガラス状になる様に複数描画
  let glass_area = new PIXI.Graphics()
  glass_area.beginFill(0x88ccee, 0.2) //半透明の水色
  for (let i = 0; i < 6; i++) {
    glass_area.drawRoundedRect(20 + i * 45, 200, 40, 80, 10)
  }
  glass_area.endFill()
  app.stage.addChild(glass_area)

  //ガラスに映る光沢を細い線状にそれぞれ描画する。
  //時間帯によって位置や強さを変化させられる様にしておく
  let glass_glare = new PIXI.Graphics()
  glass_glare.lineStyle(2, 0xffffff, 0.3)
  for (let i = 0; i < 6; i++) {
    glass_glare.moveTo(25 + i * 45, 210)
    glass_glare.bezierCurveTo(
      30 + i * 45,
      190,
      40 + i * 45,
      190,
      35 + i * 45,
      220
    )
  }
  app.stage.addChild(glass_glare)
  

  /*
  ここまででニキシー管時計の土台とガラス部分が描画できた。
  あとは loop 関数内で時間を取得して、nixie_numbers と nixie_glow_numbers のテキストを更新すればよい
  */

  //テキストを表示します。テキストの中身は hhmmss 形式で時間を表示します
  textSample = new PIXI.Text('00:00:00', {
    fontFamily: 'Arial',
    fontSize: 24,
    fill: 0xffffff,
    align: 'center',
  })
  textSample.x = 10
  textSample.y = 10
  app.stage.addChild(textSample)

  //他の図形を書くにはここを参照してみよう！
  //https://pixijs.com/7.x/examples/graphics/simple

  //アニメーションする度に呼び出される関数を指定(いじらなくてよい)
  app.ticker.add((time) => loop(time))
}

/************************************************
 *
 * アニメーションが動くところ。
 * 1フレームの間にどれだけ絵が変化するかを書く。
 *
 * まずはパソコンから時間を取得しましょう。
 * 時間は Date オブジェクトから取り出します。
 *
 * 1. new Date() を実行して、Dateオブジェクトを取り出す
 * 2. Date オブジェクトの中身から、分と秒を取り出す
 * 3. 2で取り出した値を使って四角を回す(角度は angle で指定する)
 *
 * Dateオブジェクトの使い方はここを参照してね
 * https://jsprimer.net/basic/date/#date
 *
 */

let lastSecond = -1 //最後に処理した秒を覚えておく変数
let counter = 0 //カウンター変数

let loop = (time) => {
  //この下にかいてみよう!
  counter++

  // Dateオブジェクトを取得する
  let now = new Date()

  // Dateオブジェクトから、秒、分、時間を取り出す
  let milliseconds = now.getMilliseconds() //ミリ秒が取れるよ
  let seconds = now.getSeconds() //秒が取れるよ
  let minutes = now.getMinutes() //分も取れるよ
  let hours = now.getHours() //時間も取れるよ

  /*
  // 取り出した秒、分、時間を使って四角を回転させてみよう
  rect1.angle = seconds * 6 //秒に応じて回転。1秒で6度、60秒で360度
  rect2.angle = minutes * 6 //分に応じて回転。1分で6度、60分で360度
  rect3.angle = hours * 30 + minutes / 2 //時間に応じて回転。1時間で15度、12時間で360度
  

  //分数が偶数か奇数かで動きを変える。 % 演算子は割り算の余りを求めるよ
  if (minutes % 2 == 0) {
    //余りが0(偶数の場合)
    //loader をサインカーブに沿って移動させる。X軸方向は1秒で往復、Y軸方向は2秒で往復
    // サインカーブの角度は counter を参照する
    let angleX = ((counter % 60) / 60) * 360 //0から360度まで変化
    let angleY = ((counter % 120) / 120) * 360 //0から360度まで変化
    loader.x = 150 + 100 * Math.sin((angleX * Math.PI) / 180) //X軸方向にサインカーブで移動
    loader.y = 150 + 50 * Math.sin((angleY * Math.PI) / 180) //Y軸方向にサインカーブで移動
  } else {
    //余りが1(奇数の場合)
    //loaderを円軌道で移動させる。移動は秒針と同じにする
    //円軌道の移動にはミリ秒を使って滑らかにする
    let radius = 80 //円軌道の半径
    let angle = (((seconds + milliseconds / 1000) / 60) * 360 * Math.PI) / 180 //秒に応じた角度をラジアンに変換
    loader.x = 150 + radius * Math.cos(angle - Math.PI / 2) //中心からのX座標
    loader.y = 150 + radius * Math.sin(angle - Math.PI / 2) //中心からのY座標
  }
  //1秒毎に動かすように変更する
  if (seconds !== lastSecond) {
    lastSecond = seconds

    //配列からオブジェクトを取り出して動かす
    for (let i = 0; i < objects.length; i++) {
      let obj = objects[i]

      //GSAPでイージングを追加して、オブジェクトをランダムな位置に移動させる
      gsap.to(obj, {
        duration: 0.5,
        ease: 'bounce.in',
        x: Math.random() * app.screen.width,
        y: Math.random() * app.screen.height,
      })
    }
  */

    //テキストに現在の時間を hh:mm:ss 形式で表示する
    let hh = String(hours).padStart(2, '0')
    let mm = String(minutes).padStart(2, '0')
    let ss = String(seconds).padStart(2, '0')
    textSample.text = hh + ':' + mm + ':' + ss
  }

