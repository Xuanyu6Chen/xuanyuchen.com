---
title: 'Linear Algebra (3): Determinants'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 3
draft: false
---

The determinant turns a square matrix into one number. That number says **how much $A$ scales area**, and **whether $A$ can be undone**.

We'll start with the definition and what it means in a picture, then how to compute it, its properties, and finally the invertibility test.

---
## What is the determinant 
### Definition
The determinant is a function
$$\det: M_{n \times n}(\mathbb{R}) \to \mathbb{R}$$
It takes an $n \times n$ matrix and *gives back one real number*, written $\det A$ or $|A|$.

### Geometric meaning
$A$ sends the unit square, spanned by $\mathbf{e}_1$ and $\mathbf{e}_2$, to the parallelogram spanned by its columns $A\mathbf{e}_1$ and $A\mathbf{e}_2$.

**The area of the image is $|\det A|$.** 

#### Scaling
$$\begin{bmatrix} x \\ y \end{bmatrix} \to \begin{bmatrix} cx \\ y \end{bmatrix}, \qquad \begin{bmatrix} c & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} cx \\ y \end{bmatrix}$$
The square stretches into a $c \times 1$ rectangle, so the area goes from 1 to $c$:
$$\det\begin{bmatrix} c & 0 \\ 0 & 1 \end{bmatrix} = c$$

![Figure: scaling stretches the unit square into a $c \times 1$ rectangle.](/images/linear-algebra/la-determinant-scaling.png)
*Figure: scaling stretches the unit square into a $c \times 1$ rectangle.*

#### Shear
$$\begin{bmatrix} x \\ y \end{bmatrix} \to \begin{bmatrix} x + cy \\ y \end{bmatrix}, \qquad \begin{bmatrix} 1 & c \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x + cy \\ y \end{bmatrix}$$
The square leans over into a parallelogram with the same base 1 and height 1, so the area stays 1:
$$\det\begin{bmatrix} 1 & c \\ 0 & 1 \end{bmatrix} = 1$$

![Figure: shear moves the top of the unit square over by $c$, keeping its base and height.](/images/linear-algebra/la-determinant-shear.png)
*Figure: shear moves the top of the unit square over by $c$, keeping its base and height.*

#### Swap
$$\begin{bmatrix} x \\ y \end{bmatrix} \to \begin{bmatrix} y \\ x \end{bmatrix}, \qquad \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} y \\ x \end{bmatrix}$$
The square lands on itself, so the area is still 1. But $\mathbf{e}_1$ and $\mathbf{e}_2$ flips, and **a flip makes the determinant negative**:
$$\det\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = -1$$

![Figure: the swap puts the unit square back on itself, with $\mathbf{e}1$ and $\mathbf{e}2$ traded.](/images/linear-algebra/la-determinant-swap.png)
*Figure: the swap puts the unit square back on itself, with $\mathbf{e}_1$ and $\mathbf{e}_2$ traded.*

#### Squash
$$\begin{bmatrix} x \\ y \end{bmatrix} \to (x + cy)\begin{bmatrix} a \\ b \end{bmatrix}, \qquad \begin{bmatrix} a & ca \\ b & cb \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} a(x + cy) \\ b(x + cy) \end{bmatrix}$$
The second column is $c$ times the first, so both columns lie on one line. Every vector lands on that line, and the square is squashed flat with area 0:
$$\det\begin{bmatrix} a & ca \\ b & cb \end{bmatrix} = acb - cab = 0$$
So **$\det A = 0$ means $A$ squashes the square flat**, onto a line or a point.

![Figure: the columns $(a, b)$ and $c(a, b)$ lie on one line, so the unit square is squashed onto it.](/images/linear-algebra/la-determinant-squash.png)
*Figure: the columns $(a, b)$ and $c(a, b)$ lie on one line, so the unit square is squashed onto it.*

#### Any matrix
The same holds for every **square matrix**:
- $|\det A|$ is the area of the image of the unit square, so **$A$ multiplies every area by $|\det A|$**. In $\mathbb{R}^3$ it is volume.
- The sign says whether $A$ flips space (negative) or not (positive).

## Computing the determinant
There are two methods:
- **Cofactor expansion** breaks $\det A$ into smaller determinants. It is best for small matrices, or ones with many zeros.
- **Elementary row operations** reduce $A$ to a triangular matrix first. It is faster for big matrices.

### Cofactor expansion
Let $A$ be $n \times n$. Delete row $i$ and column $j$, and call what's left $A_{ij}$. The *cofactor* of entry $a_{ij}$ is
$$C_{ij} = (-1)^{i+j}\det A_{ij}$$
The sign $(-1)^{i+j}$ follows a checkerboard:
$$\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$$

#### Along a row
Expanding along row $i$,
$$\det A = \sum_{j=1}^{n} a_{ij}C_{ij}$$
Equivalently,
$$\det A = a_{i1}C_{i1} + a_{i2}C_{i2} + \cdots + a_{in}C_{in}$$

#### Along a column
Expanding along column $j$,
$$\det A = \sum_{i=1}^{n} a_{ij}C_{ij}$$
Equivalently,
$$\det A = a_{1j}C_{1j} + a_{2j}C_{2j} + \cdots + a_{nj}C_{nj}$$

**Every row and every column gives the same answer**.

> [!example]- Example 1: find $\det A$ for $A = \begin{bmatrix} 2 & 0 & 1 \\ 3 & 0 & 4 \\ 1 & 5 & 2 \end{bmatrix}$
> Column 2 has only one nonzero entry, $a_{32} = 5$, so expand down it. Its sign is $(-1)^{3+2} = -1$:
> $$
> \begin{aligned}
> \det A &= -5\det\begin{bmatrix} 2 & 1 \\ 3 & 4 \end{bmatrix} \\
> &= -5(8 - 3) \\
> &= -25
> \end{aligned}
> $$
> Check along row 1, which has more work but the same answer:
> $$\det A = 2\det\begin{bmatrix} 0 & 4 \\ 5 & 2 \end{bmatrix} - 0 + 1\det\begin{bmatrix} 3 & 0 \\ 1 & 5 \end{bmatrix} = 2(-20) + 15 = -25$$

#### Triangular matrices
If $A$ is triangular, meaning all zeros below (or above) the diagonal, **$\det A$ is the product of the diagonal**:
$$
\begin{aligned}
\det\begin{bmatrix} a & * & * \\ 0 & b & * \\ 0 & 0 & c \end{bmatrix} &= a\det\begin{bmatrix} b & * \\ 0 & c \end{bmatrix} \\
&\text{Expand down column 1 again,} \\
&= abc
\end{aligned}
$$

### Elementary row operations
Cofactor expansion gets slow for big matrices. The faster way is to **row reduce to a triangular matrix, then multiply the diagonal**. 

Row operations are basically the same three basic matrices from above:

| Row operation                            | Basic matrix | Effect on $\det$  |
| ---------------------------------------- | ------------ | ----------------- |
| **Add a multiple of one row to another** | Shear        | No change         |
| **Swap two rows**                        | Swap         | Flips the sign    |
| **Multiply a row by $k$**                | Scaling      | Multiplies by $k$ |


> [!example]- Example 2: find $\det A$ for $A = \begin{bmatrix} 0 & 1 & 2 & 1 \\ 1 & 2 & 1 & 0 \\ 2 & 4 & 3 & 1 \\ 1 & 2 & 1 & 2 \end{bmatrix}$
> Swap rows 1 and 2 (one swap, so the sign flips):
> $$\begin{bmatrix} 1 & 2 & 1 & 0 \\ 0 & 1 & 2 & 1 \\ 2 & 4 & 3 & 1 \\ 1 & 2 & 1 & 2 \end{bmatrix}$$
> Then $R_3 - 2R_1$ and $R_4 - R_1$ (no change):
> $$U = \begin{bmatrix} 1 & 2 & 1 & 0 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 2 \end{bmatrix}$$
> $U$ is triangular and we used $r = 1$ swap:
> $$\det A = (-1)^1 \cdot (1 \cdot 1 \cdot 1 \cdot 2) = -2$$
> Cofactor expansion of a $4 \times 4$ would need four $3 \times 3$ determinants.

```python
import numpy as np
import sympy as sp

A = np.array([[0, 1, 2, 1],
              [1, 2, 1, 0],
              [2, 4, 3, 1],
              [1, 2, 1, 2]])
np.linalg.det(A)             # -2.0

sp.Matrix(A).det()           # -2 under sumpy
```

## Properties
### Product rule
$$\det(AB) = \det A \det B$$

#### Inverse
$$
\begin{aligned}
AA^{-1} &= I \\
&\text{Take det of both sides,} \\
\det A \det A^{-1} &= \det I = 1 \\
\det A^{-1} &= \frac{1}{\det A}
\end{aligned}
$$

### Transpose
$$\det A^T = \det A$$

### Scalar multiples and sums
- $\det(kA) = k^n \det A$
- **$\det(A + B) \ne \det A + \det B$** in general. 

> [!example]- Example 3: $A$ and $B$ are $3 \times 3$ with $\det A = 3$ and $\det B = -2$. Find $\det(2AB^{-1}A^T)$
> $$
> \begin{aligned}
> \det(2AB^{-1}A^T) &= 2^3 \det A \det B^{-1} \det A^T \\
> &= 8 \cdot 3 \cdot \frac{1}{-2} \cdot 3 \\
> &= -36
> \end{aligned}
> $$

## Invertibility
For an $n \times n$ matrix $A$, the following statements are equivalent:
$$
\begin{gathered}
\det A \ne 0 \\
\Updownarrow \\
A \text{ is invertible} \\
\Updownarrow \\
\text{rank}\,A = n \\
\Updownarrow \\
\text{Nul}\,A = \{\mathbf{0}\} \\
\Updownarrow \\
\text{The columns of } A \text{ are linearly independent} \\
\Updownarrow \\
\text{The columns of } A \text{ form a basis of } \mathbb{R}^n \\
\Updownarrow \\
A\mathbf{x} = \mathbf{b} \text{ has a unique solution for every } \mathbf{b}
\end{gathered}
$$
**If one of them is true, all of them are true, and if one fails, all fail. **

So to check whether $A$ is invertible, use whichever is easiest: **$\det A$ for a small matrix, the rank for a big one**.

### Why det ≠ 0 means invertible
Row reduce $A$ to an echelon form $U$, using only row additions and $r$ swaps:
$$
\begin{aligned}
\det A &= (-1)^r \det U \\
&\text{Since } U \text{ is triangular,} \\
&= (-1)^r\, u_{11}u_{22}\cdots u_{nn}
\end{aligned}
$$
Since $(-1)^r$ is never 0, **$\det A \ne 0$ exactly when every diagonal entry of $U$ is nonzero**, meaning $A\mathbf{x} = \mathbf{b}$ has a unique solution for every $\mathbf{b}$, and $A$ is invertible.

So $\det A \ne 0 \iff A$ is invertible.

> [!example]- Example 4: for which $k$ is $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & k & 3 \\ 1 & 4 & 2 \end{bmatrix}$ invertible?
> Expand along row 1:
> $$
> \begin{aligned}
> \det A &= 1(2k - 12) - 2(4 - 3) + 1(8 - k) \\
> &= 2k - 12 - 2 + 8 - k \\
> &= k - 6
> \end{aligned}
> $$
> So $A$ is invertible for every $k \ne 6$.

---
The determinant packs a square matrix into one number: how much it scales area, and whether it can be undone.

Next, we'll use determinant to find eigenvalues.
