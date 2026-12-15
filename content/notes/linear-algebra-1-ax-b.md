---
title: 'Linear Algebra (1): Ax = b'
description: ''
pubDate: 2026-10-13
updatedDate: 2026-12-14
series:
  id: linear-algebra
  order: 1
draft: false
---

This series is a set of notes for learning linear algebra. Linear algebra is the math of vectors and matrices, and it is **one of the most useful parts of math**. It sits underneath statistics, data analysis, machine learning, computer graphics, physics and economic models, since most of them come down to working with many variables at once. 

---
Most of basic linear algebra comes back to one question: **when does $A\mathbf{x} = \mathbf{b}$ have a solution, and what are all the solutions?** A system of linear equations such as
$$\begin{cases} x_1 + 2x_2 = 5 \\ 3x_1 - x_2 = 1 \end{cases}$$
is the same as one matrix equation
$$\underbrace{\begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} 5 \\ 1 \end{bmatrix}}_{\mathbf{b}}$$
where $A$ holds the coefficients, $\mathbf{x}$ the unknowns, and $\mathbf{b}$ the right-hand side. 

In general, a system has **no solution, exactly one, or infinitely many**, and this note builds the tools to tell which.

The first note starts with Gaussian elimination, then vector spaces, linear combinations and spans, column and null spaces, linear independence, bases and dimension, and finally row spaces and rank.

---
## Gaussian elimination
Gaussian elimination solves $A\mathbf{x} = \mathbf{b}$ by simplifying the equations step by step, without changing the solutions.

### Augmented matrix
The *augmented matrix* puts $\mathbf{b}$ next to $A$ as one extra column:
$$\left[\begin{array}{cc|c} 1 & 2 & 5 \\ 3 & -1 & 1 \end{array}\right] = [A \mid \mathbf{b}]$$
Each row is one equation, and each column before the bar is one variable.

### Row operations
There are three *elementary row operations*:
- *Replacement*: add a multiple of one row to another row, $R_i + kR_j$.
- *Interchange*: swap two rows, $R_i \leftrightarrow R_j$.
- *Scaling*: multiply a row by a nonzero number, $kR_i$.

They **never change the solution set**, so we can use them freely. 

### Echelon form
A matrix is in *echelon form* (REF) if
- all nonzero rows are above any zero rows,
- each leading entry (the first nonzero entry of a row) is to the right of the leading entry in the row above,
- all entries below a leading entry are zero.

$$\text{REF:} \quad \begin{bmatrix} \blacksquare & * & * & * & * \\ 0 & \blacksquare & * & * & * \\ 0 & 0 & 0 & \blacksquare & * \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

It is in *reduced echelon form* (RREF) if also
- each leading entry is $1$,
- each leading $1$ is the only nonzero entry in its column.

$$\text{RREF:} \quad \begin{bmatrix} 1 & 0 & * & 0 & * \\ 0 & 1 & * & 0 & * \\ 0 & 0 & 0 & 1 & * \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

**Every matrix has exactly one RREF.** A *pivot position* is where a leading $1$ sits in the RREF, and a *pivot column* is a column with a pivot position. Elimination clears below each pivot from left to right to get echelon form, then clears above each pivot from right to left to get RREF.

### Solving
Variables in pivot columns are *basic variables*. The rest are *free variables*, which can be any number. Reading the RREF:
- **No solution** when a row reads $[0 \ \cdots \ 0 \mid c]$ with $c \neq 0$, which says $0 = c$. The system is then *inconsistent*.
- **Exactly one solution** when it is consistent and has no free variables.
- **Infinitely many solutions** when it is consistent and has at least one free variable.

With free variables, write the solution in *parametric vector form*, one vector for the fixed part plus one vector for each free variable.

- *Infinitely many solutions*
> [!example]- Example 1: solve $\begin{cases} x_1 + 2x_2 - x_3 = 3 \\ 2x_1 + 5x_2 + x_3 = 8 \\ x_1 + 3x_2 + 2x_3 = 5 \end{cases}$
> Step 1. Clear below the first pivot:
> $$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 8 \\ 1 & 3 & 2 & 5 \end{array}\right] \xrightarrow[R_3 - R_1]{R_2 - 2R_1} \left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & 2 \\ 0 & 1 & 3 & 2 \end{array}\right]$$
> Step 2. Clear below the second pivot, then above it:
> $$\xrightarrow{R_3 - R_2} \left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right] \xrightarrow{R_1 - 2R_2} \left[\begin{array}{ccc|c} 1 & 0 & -7 & -1 \\ 0 & 1 & 3 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$$
> Step 3. Read it off. $x_1$ and $x_2$ are basic, and $x_3$ is free:
> $$\begin{cases} x_1 = -1 + 7x_3 \\ x_2 = 2 - 3x_3 \end{cases}$$
> Step 4. Write it in parametric vector form:
> $$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix} + x_3\begin{bmatrix} 7 \\ -3 \\ 1 \end{bmatrix}$$
> Every value of $x_3$ gives a solution, so there are infinitely many.

- *No solution*
> [!example]- Example 2: solve the same system with the last equation changed to $x_1 + 3x_2 + 2x_3 = 6$
> The same steps give
> $$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 8 \\ 1 & 3 & 2 & 6 \end{array}\right] \sim \left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 3 & 2 \\ 0 & 0 & 0 & 1 \end{array}\right]$$
> The last row says $0 = 1$, so the system is inconsistent and has no solution.

## Vector spaces
### Definition
A *vector space* is a set $V$ of objects, called vectors, with an addition and a scalar multiplication that follow these rules for all $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $V$ and all scalars $c, d$:
- **Closure**: $\mathbf{u} + \mathbf{v}$ and $c\mathbf{u}$ are in $V$.
- **Addition**: $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ and $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$.
- **Zero and negatives**: there is a zero vector with $\mathbf{u} + \mathbf{0} = \mathbf{u}$, and each $\mathbf{u}$ has a $-\mathbf{u}$ with $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$.
- **Scalars**: $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$, $(c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$, $c(d\mathbf{u}) = (cd)\mathbf{u}$ and $1\mathbf{u} = \mathbf{u}$.

The main example is $\mathbb{R}^n$, the column vectors with $n$ real entries. Polynomials and matrices, with their usual addition and scaling, are vector spaces too.

### Subspaces
A *subspace* of $V$ is a subset $H$ that is a vector space on its own. To check it, three things are enough:
- $\mathbf{0}$ is in $H$,
- $H$ is closed under addition,
- $H$ is closed under scalar multiplication.

So **if $\mathbf{0}$ is not in $H$, it is not a subspace**. The smallest subspace is $\{\mathbf{0}\}$, and the largest is $V$ itself.

- *Subspace check*
> [!example]- Example 3: is $H = \{(x, y, z) : x - 2y + z = 0\}$ a subspace of $\mathbb{R}^3$? Is $K = \{(x, y) : y = x + 1\}$ a subspace of $\mathbb{R}^2$?
> For $H$:
> - $(0, 0, 0)$ satisfies $0 - 0 + 0 = 0$, so $\mathbf{0}$ is in $H$.
> - If $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$ are in $H$, then
> $$
> \begin{aligned}
> (x_1 + x_2) - 2(y_1 + y_2) + (z_1 + z_2) &= (x_1 - 2y_1 + z_1) + (x_2 - 2y_2 + z_2) \\
> &= 0 + 0 = 0 &\text{Since both are in } H
> \end{aligned}
> $$
> - Likewise $cx - 2cy + cz = c(x - 2y + z) = 0$.
>
> All three hold, so $H$ is a subspace. For $K$, the point $(0, 0)$ gives $0 \neq 0 + 1$, so $\mathbf{0}$ is not in $K$ and $K$ is not a subspace.

## Linear combinations and spans
### Linear combination
A *linear combination* of $\mathbf{v}_1, \dots, \mathbf{v}_p$ is any vector
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p$$
where $c_1, \dots, c_p$ are scalars, called *weights*.

**A matrix times a vector is a linear combination of the columns.** If $A = [\mathbf{a}_1 \ \cdots \ \mathbf{a}_n]$, then
$$A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n$$
So $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is a linear combination of the columns of $A$.

### Span
The *span* of $\mathbf{v}_1, \dots, \mathbf{v}_p$ is the set of all their linear combinations:
$$\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\} = \{c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p : c_1, \dots, c_p \in \mathbb{R}\}$$
A span is always a subspace. To test whether $\mathbf{b}$ is in it, row reduce $[\mathbf{v}_1 \ \cdots \ \mathbf{v}_p \mid \mathbf{b}]$ and check that it is consistent. **The columns of an $m \times n$ matrix $A$ span $\mathbb{R}^m$ exactly when $A$ has a pivot in every row.**

- *Is b in the span*
> [!example]- Example 4: let $\mathbf{v}_1 = (1, 0, 2)$ and $\mathbf{v}_2 = (2, 1, 3)$. Is $\mathbf{b} = (4, 1, 7)$ in $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$? Is $(1, 1, 0)$?
> Step 1. Set $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{b}$:
> $$\begin{cases} c_1 + 2c_2 = 4 \\ c_2 = 1 \\ 2c_1 + 3c_2 = 7 \end{cases}$$
> Step 2. The first two give $c_2 = 1$ and $c_1 = 2$. The third checks out, $2(2) + 3(1) = 7$. So $\mathbf{b} = 2\mathbf{v}_1 + \mathbf{v}_2$ is in the span.
>
> For $(1, 1, 0)$, the first two give $c_2 = 1$ and $c_1 = -1$, but then $2(-1) + 3(1) = 1 \neq 0$. The system is inconsistent, so $(1, 1, 0)$ is not in the span.

## Column space and null space
Every matrix comes with two subspaces. One collects the outputs $A\mathbf{x}$, and the other collects the solutions of $A\mathbf{x} = \mathbf{0}$.

### Column space
For an $m \times n$ matrix $A$, the *column space* is the span of its columns:
$$\operatorname{Col} A = \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\} = \{A\mathbf{x} : \mathbf{x} \in \mathbb{R}^n\}$$
It is a subspace of $\mathbb{R}^m$, and **$A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col} A$**.

### Null space
The *null space* is the set of solutions of the *homogeneous* system $A\mathbf{x} = \mathbf{0}$:
$$\operatorname{Nul} A = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}$$
It is a subspace of $\mathbb{R}^n$. It always contains $\mathbf{0}$, the *trivial solution*, and it has other solutions exactly when there is a free variable. To describe it, solve $A\mathbf{x} = \mathbf{0}$ in parametric vector form. The vectors that multiply the free variables span $\operatorname{Nul} A$.

- *Column space and null space*
> [!example]- Example 5: let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 2 & 4 & 1 & 8 \\ 1 & 2 & 1 & 5 \end{bmatrix}$. Find a spanning set for $\operatorname{Nul} A$
> Step 1. Row reduce $A$:
> $$\begin{bmatrix} 1 & 2 & 0 & 3 \\ 2 & 4 & 1 & 8 \\ 1 & 2 & 1 & 5 \end{bmatrix} \xrightarrow[R_3 - R_1]{R_2 - 2R_1} \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 1 & 2 \end{bmatrix} \xrightarrow{R_3 - R_2} \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$
> Step 2. The pivots are in columns 1 and 3, so $x_2$ and $x_4$ are free:
> $$\begin{cases} x_1 = -2x_2 - 3x_4 \\ x_3 = -2x_4 \end{cases}$$
> Step 3. Write it in parametric vector form:
> $$\mathbf{x} = x_2\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_4\begin{bmatrix} -3 \\ 0 \\ -2 \\ 1 \end{bmatrix}$$
> So $\operatorname{Nul} A = \operatorname{Span}\{(-2, 1, 0, 0),\ (-3, 0, -2, 1)\}$, a subspace of $\mathbb{R}^4$. $\operatorname{Col} A$ is the span of the four columns, a subspace of $\mathbb{R}^3$.

## Linear independence
### Definition
Vectors $\mathbf{v}_1, \dots, \mathbf{v}_p$ are *linearly independent* if
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p = \mathbf{0}$$
only has the trivial solution $c_1 = \cdots = c_p = 0$. Otherwise they are *linearly dependent*, and **at least one of them is a linear combination of the others**.

For the columns of a matrix,
$$\text{columns of } A \text{ independent} \iff A\mathbf{x} = \mathbf{0} \text{ has only } \mathbf{x} = \mathbf{0} \iff \text{a pivot in every column}$$
Quick checks:
- A set that contains $\mathbf{0}$ is dependent.
- Two vectors are dependent exactly when one is a multiple of the other.
- More than $n$ vectors in $\mathbb{R}^n$ are always dependent.

- *Dependence relation*
> [!example]- Example 6: are $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (0, 1, 3)$, $\mathbf{v}_3 = (2, 3, -1)$ linearly independent?
> Step 1. Put them in the columns and row reduce:
> $$\begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 3 \\ 1 & 3 & -1 \end{bmatrix} \xrightarrow[R_3 - R_1]{R_2 - 2R_1} \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 3 & -3 \end{bmatrix} \xrightarrow{R_3 - 3R_2} \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{bmatrix}$$
> Step 2. Column 3 has no pivot, so $c_3$ is free and the vectors are dependent.
> Step 3. Find the relation. From the RREF, $c_1 = -2c_3$ and $c_2 = c_3$. Taking $c_3 = 1$,
> $$-2\mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}, \qquad \text{so } \mathbf{v}_3 = 2\mathbf{v}_1 - \mathbf{v}_2$$

## Bases and dimension
### Basis
A *basis* of a subspace $H$ is a set of vectors that
- is linearly independent, and
- spans $H$.

It is the smallest spanning set, with no extra vectors. The *standard basis* of $\mathbb{R}^n$ is $\mathbf{e}_1, \dots, \mathbf{e}_n$, the columns of the identity matrix $I_n$.

### Dimension
**Every basis of $H$ has the same number of vectors.** That number is the *dimension*, $\dim H$. So $\dim \mathbb{R}^n = n$ and $\dim\{\mathbf{0}\} = 0$.

If $\dim H = p$, then any $p$ linearly independent vectors in $H$ form a basis, and so do any $p$ vectors that span $H$. Only one of the two conditions needs checking.

### Bases for Col A and Nul A
- **Col A**: the pivot columns of $A$ itself, not of its echelon form. So $\dim \operatorname{Col} A$ is the number of pivots.
- **Nul A**: the vectors from the parametric vector form of $A\mathbf{x} = \mathbf{0}$. So $\dim \operatorname{Nul} A$ is the number of free variables.

- *Bases from row reduction*
> [!example]- Example 7: find bases for $\operatorname{Col} A$ and $\operatorname{Nul} A$, with $A$ from Example 5
> The echelon form from Example 5 has pivots in columns 1 and 3. Take those columns from $A$ itself:
> $$\operatorname{Col} A: \left\{\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}\right\}, \qquad \dim \operatorname{Col} A = 2$$
> The two vectors from the parametric vector form are independent, since each has a $1$ where the other has a $0$:
> $$\operatorname{Nul} A: \left\{\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -3 \\ 0 \\ -2 \\ 1 \end{bmatrix}\right\}, \qquad \dim \operatorname{Nul} A = 2$$

## Row space and rank
### Row space
The *row space* $\operatorname{Row} A$ is the span of the rows of $A$, a subspace of $\mathbb{R}^n$. Row operations do not change it, so **the nonzero rows of an echelon form are a basis for $\operatorname{Row} A$**.

### Rank
The *rank* of $A$ is the dimension of its column space:
$$\operatorname{rank} A = \dim \operatorname{Col} A = \text{number of pivots}$$
Rows and columns give the same count, so $\dim \operatorname{Row} A = \operatorname{rank} A$ too.

- *Row space and rank*
> [!example]- Example 8: find a basis for $\operatorname{Row} A$ and the rank of $A$ from Example 5
> The nonzero rows of the echelon form are a basis for $\operatorname{Row} A$:
> $$\{(1, 2, 0, 3),\ (0, 0, 1, 2)\}$$
> There are 2 pivots, so $\operatorname{rank} A = 2$. This matches $\dim \operatorname{Col} A = 2$ from Example 7 and $\dim \operatorname{Row} A = 2$ here.

## Rank–nullity Theorem
The dimension of the null space is called the *nullity*. For an $m \times n$ matrix $A$,
$$\operatorname{rank} A + \dim \operatorname{Nul} A = n$$
**Rank plus nullity equals the number of columns**.

- $\operatorname{rank} A \le \min(m, n)$
- **Columns independent** $\iff \dim \operatorname{Nul} A = 0 \iff \operatorname{rank} A = n$.

- *Check with Example 5*
> [!example]- Example 9: check rank–nullity for $A$ from Example 5
> $A$ is $3 \times 4$, so $n = 4$. Example 8 gave $\operatorname{rank} A = 2$, and Example 7 gave $\dim \operatorname{Nul} A = 2$:
> $$\operatorname{rank} A + \dim \operatorname{Nul} A = 2 + 2 = 4 = n$$

- *Impossible null space*
> [!example]- Example 10: can a $6 \times 9$ matrix have a null space of dimension 2?
> The rank is at most $\min(6, 9) = 6$, so by rank–nullity
> $$\dim \operatorname{Nul} A = 9 - \operatorname{rank} A \ge 9 - 6 = 3$$
> So the null space has dimension at least 3, and **2 is impossible**.

---
Solving $A\mathbf{x} = \mathbf{b}$ comes down to row reducing, and the pivots tell us everything: whether a solution exists, how many there are, and the size of $\operatorname{Col} A$, $\operatorname{Nul} A$ and $\operatorname{Row} A$.

Next, we'll look at functions between vector spaces that keep addition and scalar multiplication, the linear transformations.
