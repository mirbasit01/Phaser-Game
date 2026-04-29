import Phaser from "phaser";




class Game extends Phaser.Scene{
 
    preload() {

    }
    create(){
       const ball = this.add.circle(400, 250, 10, 0x00ff00, 1)
        this.physics.add.existing(ball)
        ball.body.setBounce(1, 1)

        

        ball.body.setCollideWorldBounds(true, 1, 1)

        ball.body.setVelocity(-200, 0)
        
        const leftpaddd = this.add.rectangle(50, 250, 30, 100, 0x0000ff, 1)
        this.physics.add.existing(leftpaddd, true)
        // leftpaddd.body.setBounce(1, 1)


        this.physics.add.collider(leftpaddd, ball)
    }
}


export default Game