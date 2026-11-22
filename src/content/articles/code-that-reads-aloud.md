---
title: Code that reads aloud
description: The l1ne syntax has one rule above the others. Every operator must have exactly one short English reading, and a program's theorems travel with its hash.
date: 2026-07-12
program: l1ne
---

The first draft of the l1ne syntax opens with a constraint that is unusual for a programming language:

> l1ne code must read aloud as a precise English statement.

Every operator has one canonical reading, and new syntax is rejected if it has no short, unambiguous one. `value :: Int` reads "value has the type Int". `p implies q` reads "if p, then q". `exists! x in xs: p(x)` reads "there exists exactly one x in xs for which p of x holds".

Mathematical prose allows many phrasings for the same thing: "q if p", "p only if q", "p is sufficient for q". l1ne fixes one reading per form and uses it everywhere: in the specification, the documentation and the compiler's error messages.

## A small program

```ln
module examples.primes

use std.io.{Console}
use std.text.{show}

fn isPrime(n :: Int) -> Bool {
    2 <= n and not (exists d in 2..n: n % d == 0)
}

fn primesBelow(limit :: Int) -> [Int] {
    require limit >= 0
    [n : n in 2..limit, isPrime(n)]
}

law goldbachBelow100: forall n in [m : m in 4..=100, m % 2 == 0]:
    exists p in 2..n: isPrime(p) and isPrime(n - p)

pub fn main() -> Unit uses Console {
    Console.println("primes below 30: " + show(primesBelow(30)))
}
```

Read `primesBelow` aloud: "a function from limit of type Int returning a list of Int. It requires that limit is at least zero. It is the list of every n such that n is in 2 to limit and n is prime."

## Effects are written down

`main` declares `uses Console`. A function without a `uses` clause has the empty effect set, which means it is pure. That rule is what lets the runtime run code with no container around it: the only way out is through an effect a broker has granted.

## Laws travel with the code

`law` declarations are part of a module. They are hashed with it, so a module's stated theorems travel with its code. Two quantifier domains keep their meaning apart:

- `forall n in xs: p(n)` ranges over a finite value and **computes** a `Bool`.
- `forall n :: Int: p(n)` ranges over a type and only **states** a proposition. It is legal only inside a `law`.

Whether a law is checked on every build, only in debug builds, or discharged by a proof is a build setting, not syntax.

## What is left out

The surface language has no macros, no methods, no custom operators, no implicit mutation, no hidden I/O and no implicit truthiness. Each of these would make a line mean something different from what it says aloud.

Today the parser reads this syntax and prints the tree. Type checking, hashing and evaluation come next. The full contract is in [docs/design/syntax-v0.md](https://github.com/l1ne-company/l1ne/blob/main/docs/design/syntax-v0.md).
