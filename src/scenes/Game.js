import Phaser from "phaser";

class Game extends Phaser.Scene {


  init(){
       this.paddingRightVelocity =  new Phaser.Math.Vector2(0, 0)

  }




  preload() {}
  create() {
    this.ball = this.add.circle(400, 250, 10, 0x00ff00, 1);
    this.physics.add.existing(this.ball);
    this.ball.body.setBounce(1, 1);

    this.ball.body.setCollideWorldBounds(true, 1, 1);

    this.ball.body.setVelocity(
      Phaser.Math.Between(-200, 200),
      Phaser.Math.Between(-200, 200),
    );

    this.leftpaddd = this.add.rectangle(50, 250, 30, 100, 0x0000ff, 1);
    this.physics.add.existing(this.leftpaddd, true);

    this.rightpaddd = this.add.rectangle(750, 250, 30, 100, 0xff0000, 1);
    this.physics.add.existing(this.rightpaddd, true);

    this.physics.add.collider(this.leftpaddd, this.ball);
    this.physics.add.collider(this.rightpaddd, this.ball);

    this.cursors = this.input.keyboard.createCursorKeys();
  }

  update() {
    /** @type {Phaser.Types.Physics.Arcade.StaticBody} */
    const body = this.leftpaddd.body;

    if (this.cursors.up.isDown) {
      this.leftpaddd.y -= 10;
      body.updateFromGameObject();
    } else if (this.cursors.down.isDown) {
      this.leftpaddd.y += 10;
      body.updateFromGameObject();
    }

    const deff = this.ball.y - this.rightpaddd.y;
    if(Math.abs(deff) < 10){
        return
    }
    const aispeed = 3;
    if (deff < 0) {
      // ball is above the right paddle
      this.paddingRightVelocity.y = -aispeed;
      if(this.paddingRightVelocity.y < -10){
        this.paddingRightVelocity.y = -10;
      }
     
    }else if (deff > 0){
        // ball is below the right paddle
        this.paddingRightVelocity.y = aispeed;
        if(this.paddingRightVelocity.y >10){
        this.paddingRightVelocity.y = 10;
      }
    }
     this.rightpaddd.y += this.paddingRightVelocity.y;
      this.rightpaddd.body.updateFromGameObject();
  }
}

export default Game;
