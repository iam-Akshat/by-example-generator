// Go has various value types including strings,
// integers, floats, booleans, etc.

package main

import "fmt"

func main() {

    // `var` declares one or more variables.
    var a = "initial"
    fmt.Println(a)

    // You can declare multiple variables at once.
    var b, c int = 1, 2
    fmt.Println(b, c)

    // Go will infer the type of initialized variables.
    var d = true
    fmt.Println(d)

    // Variables declared without initialization are zero-valued.
    // For example, the zero value for an `int` is `0`.
    var e int
    fmt.Println(e)

    // The `:=` syntax is shorthand for declaring and
    // initializing a variable.
    // This is equivalent to `var f string = "apple"`.
    f := "apple"
    fmt.Println(f)

}
