class Vec2 {
    constructor(x, y) {
        this.x = x
        this.y = y
    }

    add(other) {
        return new Vec2(this.x + other.x, this.y + other.y)
    }

    divide(other) {
        return new Vec2(this.x / other.x, this.y / other.y)
    }

    equal(other) {
        return this.x == other.x && this.y == other.y
    }
}
