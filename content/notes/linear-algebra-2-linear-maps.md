---
title: 'Linear Algebra (2): Linear Maps'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 2
draft: false
---

A linear transformation is a function between vector spaces that **keeps addition and scalar multiplication**. The same idea covers maps on $\mathbb{R}^n$, on polynomials and on matrices.

We'll start with the definition and examples, then ordered bases, the matrix of a linear transformation, change of basis, and finally invertibility and isomorphism.

---
## Linear transformations
### Definition
Let $V$ and $W$ be vector spaces. A function
$$T: V \to W$$
is a **linear transformation** if it satisfies both conditions below, for every $\mathbf{u}, \mathbf{v} \in V$ and every scalar $c$.

#### Additivity
$$T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$$

#### Homogeneity
$$T(c\mathbf{u}) = cT(\mathbf{u})$$

#### Zero
Every linear transformation sends zero to zero:
$$
\begin{aligned}
T(\mathbf{0}) &= T(0 \cdot \mathbf{0}) \\
&\text{Since } T \text{ is homogeneous,} \\
&= 0 \cdot T(\mathbf{0}) \\
&= \mathbf{0}
\end{aligned}
$$
So **if want to show $T$ is not linear, check $T(\mathbf{0})$ first**. 

#### Examples

| Transformation | Linear? | Reason |
| --- | --- | --- |
| $T(x, y) = (3x - y,\ x + 4y)$ | Yes | Each entry is a combination of $x$ and $y$ |
| $T(x, y) = (x,\ y - 2)$ | No | $T(\mathbf{0}) = (0, -2) \ne \mathbf{0}$ |
| $T(x, y) = (x,\ y^3)$ | No | Fails homogeneity |
| $T(x, y) = 2xy$ | No | Fails additivity |
| $T(x, y) = (0, 0)$ | Yes | The zero transformation |
| $T(x, y) = \lvert y \rvert$ | No | $T(-\mathbf{v}) \ne -T(\mathbf{v})$ in general |
| $T(x, y) = (y, x)$ | Yes | Swaps the coordinates |
| $T(\mathbf{v}) = A\mathbf{v}$ | Yes | Multiplying by a fixed matrix $A$ |

### Polynomial spaces
$$P_n = \{a_0 + a_1t + \cdots + a_nt^n\}$$

Its standard basis is
$$\mathcal{E} = (1, t, t^2, \dots, t^n)$$
so
$$\dim P_n = n + 1$$
For example, $P_3 = \{a + bt + ct^2 + dt^3\}$, and **we can think of a polynomial as its vector of coefficients**:
$$a + bt + ct^2 + dt^3 \quad \longleftrightarrow \quad \begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix}$$

> [!example]- Example 1: let $T: P_2 \to P_2$, $T(p) = (t + 2)p' - p$. Show $T$ is linear, and find $T(p)$ for $p = a + bt + ct^2$
> Step 1. Check additivity. For polynomials $p$ and $q$:
> $$
> \begin{aligned}
> T(p + q) &= (t + 2)(p + q)' - (p + q) \\
> &\text{Since the derivative of a sum is the sum of the derivatives,} \\
> &= (t + 2)p' + (t + 2)q' - p - q \\
> &= \big[(t + 2)p' - p\big] + \big[(t + 2)q' - q\big] \\
> &= T(p) + T(q)
> \end{aligned}
> $$
> Step 2. Check homogeneity. For a polynomial $p$ and a scalar $k$:
> $$
> \begin{aligned}
> T(kp) &= (t + 2)(kp)' - kp \\
> &\text{Since constants come out of the derivative,} \\
> &= k(t + 2)p' - kp \\
> &= k\big[(t + 2)p' - p\big] \\
> &= kT(p)
> \end{aligned}
> $$
> Both hold, so $T$ is linear.
>
> Step 3. Calculate $p'$:
> $$p' = b + 2ct$$
> Step 4. Multiply by $t + 2$:
> $$(t + 2)p' = bt + 2ct^2 + 2b + 4ct = 2b + (b + 4c)t + 2ct^2$$
> Step 5. Subtract $p$:
> $$T(p) = 2b + (b + 4c)t + 2ct^2 - (a + bt + ct^2) = (2b - a) + 4ct + ct^2$$
> In coefficient form,
> $$\begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} -a + 2b \\ 4c \\ c \end{bmatrix}$$

### Matrix spaces
$$M_{2 \times 2} = \left\{\begin{bmatrix} a & b \\ c & d \end{bmatrix} : a, b, c, d \in \mathbb{R}\right\}$$

Its standard basis is
$$\mathcal{E} = (E_{11}, E_{12}, E_{21}, E_{22})$$
where
$$E_{11} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \quad E_{12} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad E_{21} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \quad E_{22} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$$

Every matrix **is a combination of them**:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} = aE_{11} + bE_{12} + cE_{21} + dE_{22}$$
so $\dim M_{2 \times 2} = 4$, and in general
$$\dim M_{m \times n} = mn$$

With this order, a matrix also **becomes a vector of coefficients**:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} \quad \longleftrightarrow \quad \begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix}$$

> [!example]- Example 2: let $A = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ and $T: M_{2 \times 2} \to M_{2 \times 2}$, $T(X) = AX - XA$. Show $T$ is linear, and find $T(X)$ for $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$
> Step 1. Check additivity. For matrices $X$ and $Y$:
> $$
> \begin{aligned}
> T(X + Y) &= A(X + Y) - (X + Y)A \\
> &\text{Since matrix multiplication distributes over addition,} \\
> &= AX + AY - XA - YA \\
> &= (AX - XA) + (AY - YA) \\
> &= T(X) + T(Y)
> \end{aligned}
> $$
> Step 2. Check homogeneity. For a matrix $X$ and a scalar $k$:
> $$
> \begin{aligned}
> T(kX) &= A(kX) - (kX)A \\
> &\text{Since scalars move out of a matrix product,} \\
> &= kAX - kXA \\
> &= k(AX - XA) \\
> &= kT(X)
> \end{aligned}
> $$
> Both hold, so $T$ is linear.
>
> Step 3. Calculate $AX$:
> $$AX = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} a & b \\ 3c & 3d \end{bmatrix}$$
> Step 4. Calculate $XA$:
> $$XA = \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} a & 3b \\ c & 3d \end{bmatrix}$$
> Step 5. Subtract:
> $$T(X) = AX - XA = \begin{bmatrix} 0 & -2b \\ 2c & 0 \end{bmatrix}$$
> In coefficient form,
> $$\begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix} \mapsto \begin{bmatrix} 0 \\ -2b \\ 2c \\ 0 \end{bmatrix}$$

## Ordered bases

### Definition
A basis of $V$ is a linearly independent set that spans $V$. 
An *ordered basis* is a basis **listed in a fixed order**:
$$\mathcal{B} = (\mathbf{b}_1, \mathbf{b}_2, \dots, \mathbf{b}_n)$$

The order matters because it decides which coordinate goes in which position.

### Coordinate vectors
If
$$\mathbf{v} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_n\mathbf{b}_n$$
then the **coordinate vector of $\mathbf{v}$ relative to $\mathcal{B}$** is
$$[\mathbf{v}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}$$

To find $[\mathbf{v}]_{\mathcal{B}}$ for another basis:
1. Write $\mathbf{v}$ as a combination of the basis vectors with unknown weights.
2. Compare entries (or coefficients) to get a linear system.
3. Solve it. The solution is $[\mathbf{v}]_{\mathcal{B}}$.

![Figure: the same $\mathbf{v} = (4, 5)$ in two ordered bases. In $\mathcal{E}$ it is $4\mathbf{e}1 + 5\mathbf{e}2$, and in $\mathcal{B}$ it is $3\mathbf{b}1 + 1\mathbf{b}2$.](/images/linear-algebra/la-coordinates-two-bases.png)
*Figure: the same $\mathbf{v} = (4, 5)$ in two ordered bases. In $\mathcal{E}$ it is $4\mathbf{e}_1 + 5\mathbf{e}_2$, and in $\mathcal{B}$ it is $3\mathbf{b}_1 + 1\mathbf{b}_2$.*

> [!example]- Example 3: let $\mathcal{B} = \left(\begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix}\right)$. Find $[\mathbf{v}]_{\mathcal{B}}$ for $\mathbf{v} = \begin{bmatrix} 4 \\ 5 \end{bmatrix}$
> Step 1. Write a linear combination:
> $$\begin{bmatrix} 4 \\ 5 \end{bmatrix} = c_1\begin{bmatrix} 1 \\ 2 \end{bmatrix} + c_2\begin{bmatrix} 1 \\ -1 \end{bmatrix}$$
> Step 2. Compare entries:
> $$\begin{cases} c_1 + c_2 = 4 \\ 2c_1 - c_2 = 5 \end{cases}$$
> Step 3. Solve. Adding the two equations gives $3c_1 = 9$, so
> $$c_1 = 3, \qquad c_2 = 1$$
> Answer:
> $$[\mathbf{v}]_{\mathcal{B}} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}, \qquad \text{while} \qquad [\mathbf{v}]_{\mathcal{E}} = \begin{bmatrix} 4 \\ 5 \end{bmatrix}$$
> Same vector, different coordinate systems.
>
> If we switch the order to $\mathcal{B}' = (\mathbf{b}_2, \mathbf{b}_1)$, the coordinates switch too:
> $$[\mathbf{v}]_{\mathcal{B}'} = \begin{bmatrix} 1 \\ 3 \end{bmatrix}$$

- *Polynomial ordered basis*
> [!example]- Example 4: let $\mathcal{B} = (1,\ 1 + t,\ t + t^2)$ be an ordered basis for $P_2$. Find $[p]_{\mathcal{B}}$ for $p = 4 + 7t + 2t^2$
> Step 1. Write a linear combination:
> $$4 + 7t + 2t^2 = c_1(1) + c_2(1 + t) + c_3(t + t^2)$$
> Step 2. Collect like terms:
> $$4 + 7t + 2t^2 = (c_1 + c_2) + (c_2 + c_3)t + c_3t^2$$
> Step 3. Compare coefficients:
> $$\begin{cases} c_1 + c_2 = 4 \\ c_2 + c_3 = 7 \\ c_3 = 2 \end{cases}$$
> Solving from the bottom up,
> $$c_3 = 2, \qquad c_2 = 5, \qquad c_1 = -1$$
> Answer:
> $$[p]_{\mathcal{B}} = \begin{bmatrix} -1 \\ 5 \\ 2 \end{bmatrix}, \qquad \text{while} \qquad [p]_{\mathcal{E}} = \begin{bmatrix} 4 \\ 7 \\ 2 \end{bmatrix}$$

- *Matrix ordered basis*
> [!example]- Example 5: let $\mathcal{B} = (B_1, B_2, B_3, B_4)$ with $B_1 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, $B_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, $B_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$, $B_4 = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$. Find $[X]_{\mathcal{B}}$ for $X = \begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix}$
> Step 1. Write a linear combination:
> $$X = c_1B_1 + c_2B_2 + c_3B_3 + c_4B_4$$
> so
> $$\begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} c_1 + c_3 & c_2 + c_4 \\ c_2 - c_4 & c_1 - c_3 \end{bmatrix}$$
> Step 2. Compare entries:
> $$\begin{cases} c_1 + c_3 = 4 \\ c_1 - c_3 = 2 \\ c_2 + c_4 = 3 \\ c_2 - c_4 = 1 \end{cases}$$
> Step 3. Solve the two pairs:
> $$c_1 = 3, \qquad c_2 = 2, \qquad c_3 = 1, \qquad c_4 = 1$$
> Answer:
> $$[X]_{\mathcal{B}} = \begin{bmatrix} 3 \\ 2 \\ 1 \\ 1 \end{bmatrix}, \qquad \text{while} \qquad [X]_{\mathcal{E}} = \begin{bmatrix} 4 \\ 3 \\ 1 \\ 2 \end{bmatrix}$$

## Matrix of a linear transformation
A linear transformation is a rule, so we use a matrix to write that rule as numbers.

### Definition
Let $T: V \to W$ be a linear transformation. To write it as a matrix, we pick two ordered bases, $\mathcal{B}$ for the inputs in $V$ and $\mathcal{C}$ for the outputs in $W$:
$$\mathcal{B} = (\mathbf{b}_1, \dots, \mathbf{b}_n), \qquad \mathcal{C} = (\mathbf{c}_1, \dots, \mathbf{c}_m)$$
The **matrix of $T$ relative to $\mathcal{B}$ and $\mathcal{C}$** is
$$[T]_{\mathcal{C} \leftarrow \mathcal{B}} = \begin{bmatrix} | & | & & | \\ [T(\mathbf{b}_1)]_{\mathcal{C}} & [T(\mathbf{b}_2)]_{\mathcal{C}} & \cdots & [T(\mathbf{b}_n)]_{\mathcal{C}} \\ | & | & & | \end{bmatrix}$$

The matrix has one row per basis vector of $W$ and one column per basis vector of $V$, so its size is
$$\dim W \times \dim V$$
that is, output dimension × input dimension.

- *Standard basis in ℝⁿ*
> [!example]- Example 6: let $T: \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x - y,\ x + 3y,\ 4x)$. Find its standard matrix
> Step 1. Apply $T$ to each standard basis vector:
> $$T(\mathbf{e}_1) = T(1, 0) = \begin{bmatrix} 2 \\ 1 \\ 4 \end{bmatrix}, \qquad T(\mathbf{e}_2) = T(0, 1) = \begin{bmatrix} -1 \\ 3 \\ 0 \end{bmatrix}$$
> Step 2. Put them in the columns:
> $$[T] = \begin{bmatrix} 2 & -1 \\ 1 & 3 \\ 4 & 0 \end{bmatrix}$$
> It is $3 \times 2$, output dimension × input dimension, as expected.
>
> Check with $\mathbf{v} = (1, 2)$:
> $$[T]\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 7 \\ 4 \end{bmatrix} = T(1, 2)$$

- *Polynomial substitution*
> [!example]- Example 7: let $T: P_3 \to P_3$, $T(p) = p(t + 2)$, with $\mathcal{B} = (1, t, t^2, t^3)$. Find $[T]_{\mathcal{B}}$
> Step 1. Apply $T$ to each basis polynomial:
> $$
> \begin{aligned}
> T(1) &= 1 \\
> T(t) &= t + 2 \\
> T(t^2) &= (t + 2)^2 = 4 + 4t + t^2 \\
> T(t^3) &= (t + 2)^3 = 8 + 12t + 6t^2 + t^3
> \end{aligned}
> $$
> Step 2. Find their coordinates in $\mathcal{B}$:
> $$[T(1)]_{\mathcal{B}} = \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \quad [T(t)]_{\mathcal{B}} = \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \quad [T(t^2)]_{\mathcal{B}} = \begin{bmatrix} 4 \\ 4 \\ 1 \\ 0 \end{bmatrix}, \quad [T(t^3)]_{\mathcal{B}} = \begin{bmatrix} 8 \\ 12 \\ 6 \\ 1 \end{bmatrix}$$
> Step 3. Put them in the columns:
> $$[T]_{\mathcal{B}} = \begin{bmatrix} 1 & 2 & 4 & 8 \\ 0 & 1 & 4 & 12 \\ 0 & 0 & 1 & 6 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$
> Check with $p = t + t^2$, so $[p]_{\mathcal{B}} = (0, 1, 1, 0)$:
> $$[T]_{\mathcal{B}}\begin{bmatrix} 0 \\ 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 6 \\ 5 \\ 1 \\ 0 \end{bmatrix}, \qquad T(p) = (t + 2) + (t + 2)^2 = 6 + 5t + t^2$$

- *Different input and output bases*
> [!example]- Example 8: let $D: P_2 \to P_1$, $D(p) = p'$, with $\mathcal{B} = (1, t, t^2)$ and $\mathcal{C} = (1,\ 1 + t)$. Find $[D]_{\mathcal{C} \leftarrow \mathcal{B}}$
> Step 1. Apply $D$ to each basis polynomial of $\mathcal{B}$:
> $$D(1) = 0, \qquad D(t) = 1, \qquad D(t^2) = 2t$$
> Step 2. Write each result in $\mathcal{C}$. The first two are quick, $0 = 0 \cdot 1 + 0(1 + t)$ and $1 = 1 \cdot 1 + 0(1 + t)$. For $2t$:
> $$2t = c_1(1) + c_2(1 + t) = (c_1 + c_2) + c_2t \quad\Rightarrow\quad \begin{cases} c_1 + c_2 = 0 \\ c_2 = 2 \end{cases}$$
> so $c_2 = 2$ and $c_1 = -2$. The coordinates are
> $$[D(1)]_{\mathcal{C}} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \qquad [D(t)]_{\mathcal{C}} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad [D(t^2)]_{\mathcal{C}} = \begin{bmatrix} -2 \\ 2 \end{bmatrix}$$
> Step 3. Put them in the columns:
> $$[D]_{\mathcal{C} \leftarrow \mathcal{B}} = \begin{bmatrix} 0 & 1 & -2 \\ 0 & 0 & 2 \end{bmatrix}$$
> It is $2 \times 3$, since $\dim P_1 = 2$ and $\dim P_2 = 3$.
>
> Check with $p = 3 + 2t + 5t^2$, so $[p]_{\mathcal{B}} = (3, 2, 5)$:
> $$[D]_{\mathcal{C} \leftarrow \mathcal{B}}\begin{bmatrix} 3 \\ 2 \\ 5 \end{bmatrix} = \begin{bmatrix} -8 \\ 10 \end{bmatrix}$$
> and indeed $-8(1) + 10(1 + t) = 2 + 10t = D(p)$.

## Change of basis
The vector stays the same, and only its coordinates change. A change-of-basis matrix is the matrix of the identity map $I(\mathbf{v}) = \mathbf{v}$, with $\mathcal{B}$ for the inputs and $\mathcal{C}$ for the outputs, so the column recipe from the last section still works.

### From a basis to the standard basis
Suppose
$$\mathcal{B} = (\mathbf{b}_1, \mathbf{b}_2, \dots, \mathbf{b}_n)$$
Define
$$P_{\mathcal{B}} = \begin{bmatrix} | & | & & | \\ \mathbf{b}_1 & \mathbf{b}_2 & \cdots & \mathbf{b}_n \\ | & | & & | \end{bmatrix}$$
where the columns are written in standard coordinates. Then
$$[\mathbf{v}]_{\mathcal{E}} = P_{\mathcal{B}}\,[\mathbf{v}]_{\mathcal{B}}$$
and
$$[\mathbf{v}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\,[\mathbf{v}]_{\mathcal{E}}$$

### From one basis to another
Suppose
$$\mathcal{B} = (\mathbf{b}_1, \dots, \mathbf{b}_n), \qquad \mathcal{C} = (\mathbf{c}_1, \dots, \mathbf{c}_n)$$
We know that
$$[\mathbf{v}]_{\mathcal{E}} = P_{\mathcal{B}}\,[\mathbf{v}]_{\mathcal{B}} \qquad \text{and} \qquad [\mathbf{v}]_{\mathcal{C}} = P_{\mathcal{C}}^{-1}\,[\mathbf{v}]_{\mathcal{E}}$$
Substituting,
$$[\mathbf{v}]_{\mathcal{C}} = P_{\mathcal{C}}^{-1}P_{\mathcal{B}}\,[\mathbf{v}]_{\mathcal{B}}$$
Therefore, the **change-of-basis matrix from $\mathcal{B}$ to $\mathcal{C}$** is
$$P_{\mathcal{C} \leftarrow \mathcal{B}} = P_{\mathcal{C}}^{-1}P_{\mathcal{B}}$$
An equivalent way to build it is column by column:
$$P_{\mathcal{C} \leftarrow \mathcal{B}} = \begin{bmatrix} | & & | \\ [\mathbf{b}_1]_{\mathcal{C}} & \cdots & [\mathbf{b}_n]_{\mathcal{C}} \\ | & & | \end{bmatrix}$$

![Figure: the same $\mathbf{v} = (4, 5)$ is $3\mathbf{b}1 + 1\mathbf{b}2$ and $-1\mathbf{c}1 + 5\mathbf{c}2$. $P{\mathcal{C} \leftarrow \mathcal{B}}$ turns $\mathbf{v}{\mathcal{B}} = (3, 1)$ into $\mathbf{v}{\mathcal{C}} = (-1, 5)$ (Example 9).](/images/linear-algebra/la-change-of-basis.png)
*Figure: the same $\mathbf{v} = (4, 5)$ is $3\mathbf{b}_1 + 1\mathbf{b}_2$ and $-1\mathbf{c}_1 + 5\mathbf{c}_2$. $P_{\mathcal{C} \leftarrow \mathcal{B}}$ turns $[\mathbf{v}]_{\mathcal{B}} = (3, 1)$ into $[\mathbf{v}]_{\mathcal{C}} = (-1, 5)$ (Example 9).*

- *Two bases in ℝ²*
> [!example]- Example 9: let $\mathcal{B} = \left(\begin{bmatrix} 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix}\right)$ and $\mathcal{C} = \left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \end{bmatrix}\right)$. Find $P_{\mathcal{C} \leftarrow \mathcal{B}}$
> Step 1. Write each vector of $\mathcal{B}$ in $\mathcal{C}$. For $\mathbf{b}_1$:
> $$\begin{bmatrix} 1 \\ 2 \end{bmatrix} = c_1\begin{bmatrix} 1 \\ 0 \end{bmatrix} + c_2\begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad\Rightarrow\quad \begin{cases} c_1 + c_2 = 1 \\ c_2 = 2 \end{cases} \quad\Rightarrow\quad [\mathbf{b}_1]_{\mathcal{C}} = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$$
> For $\mathbf{b}_2$:
> $$\begin{bmatrix} 1 \\ -1 \end{bmatrix} = c_1\begin{bmatrix} 1 \\ 0 \end{bmatrix} + c_2\begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad\Rightarrow\quad \begin{cases} c_1 + c_2 = 1 \\ c_2 = -1 \end{cases} \quad\Rightarrow\quad [\mathbf{b}_2]_{\mathcal{C}} = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$$
> Step 2. Put them in the columns:
> $$P_{\mathcal{C} \leftarrow \mathcal{B}} = \begin{bmatrix} -1 & 2 \\ 2 & -1 \end{bmatrix}$$
> Check with $\mathbf{v} = (4, 5)$ from Example 3, where $[\mathbf{v}]_{\mathcal{B}} = (3, 1)$:
> $$[\mathbf{v}]_{\mathcal{C}} = \begin{bmatrix} -1 & 2 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} 3 \\ 1 \end{bmatrix} = \begin{bmatrix} -1 \\ 5 \end{bmatrix}$$
> and indeed $-1\begin{bmatrix} 1 \\ 0 \end{bmatrix} + 5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 5 \end{bmatrix}$.

- *Polynomial change of basis*
> [!example]- Example 10: let $\mathcal{E} = (1, t, t^2)$ and $\mathcal{B} = (1,\ 1 + t,\ t + t^2)$ from Example 4. Find $P_{\mathcal{E} \leftarrow \mathcal{B}}$ and $P_{\mathcal{B} \leftarrow \mathcal{E}}$
> $P_{\mathcal{E} \leftarrow \mathcal{B}}$: write each polynomial of $\mathcal{B}$ in standard coordinates,
> $$[1]_{\mathcal{E}} = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \qquad [1 + t]_{\mathcal{E}} = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad [t + t^2]_{\mathcal{E}} = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$
> so
> $$P_{\mathcal{E} \leftarrow \mathcal{B}} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$
> $P_{\mathcal{B} \leftarrow \mathcal{E}}$: write each standard polynomial in $\mathcal{B}$,
> $$1 = 1, \qquad t = -1 + (1 + t), \qquad t^2 = 1 - (1 + t) + (t + t^2)$$
> so
> $$P_{\mathcal{B} \leftarrow \mathcal{E}} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$$
> Check with $p = 4 + 7t + 2t^2$:
> $$[p]_{\mathcal{B}} = P_{\mathcal{B} \leftarrow \mathcal{E}}\begin{bmatrix} 4 \\ 7 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 \\ 5 \\ 2 \end{bmatrix}$$
> This matches Example 4.

## Invertibility
A linear transformation is invertible when we can undo it, so every output comes back from exactly one input. 

### Definition
A linear transformation
$$T: V \to W$$
is invertible if there exists a transformation
$$T^{-1}: W \to V$$
that undoes it, so
$$T^{-1}(T(\mathbf{v})) = \mathbf{v} \quad \text{and} \quad T(T^{-1}(\mathbf{w})) = \mathbf{w}$$
for every $\mathbf{v}$ in $V$ and $\mathbf{w}$ in $W$. Then $T^{-1}$ is linear too.

**$A$ has to be square and full rank**. Its inverse is the $n \times n$ matrix $A^{-1}$ with
$$AA^{-1} = A^{-1}A = I$$

### Properties
$$(A^{-1})^{-1} = A, \qquad (AB)^{-1} = B^{-1}A^{-1}, \qquad (A^T)^{-1} = (A^{-1})^T$$

### Finding the inverse
Row reduce $[A \mid I]$. When $A$ is square and full rank, its RREF is $I$, and the right side becomes $A^{-1}$:
$$[A \mid I] \sim [I \mid A^{-1}]$$

- *Inverse by row reduction*
> [!example]- Example 11: find $A^{-1}$ for $A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 5 & 1 \\ 0 & 2 & 3 \end{bmatrix}$
> Step 1. Set up $[A \mid I]$:
> $$\left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 2 & 5 & 1 & 0 & 1 & 0 \\ 0 & 2 & 3 & 0 & 0 & 1 \end{array}\right]$$
> Step 2. Clear below the pivots:
> $$\xrightarrow{R_2 - 2R_1} \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & -2 & 1 & 0 \\ 0 & 2 & 3 & 0 & 0 & 1 \end{array}\right] \xrightarrow{R_3 - 2R_2} \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & -2 & 1 & 0 \\ 0 & 0 & 1 & 4 & -2 & 1 \end{array}\right]$$
> Step 3. Clear above the pivots:
> $$\xrightarrow{R_2 - R_3} \left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & -6 & 3 & -1 \\ 0 & 0 & 1 & 4 & -2 & 1 \end{array}\right] \xrightarrow{R_1 - 2R_2} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 13 & -6 & 2 \\ 0 & 1 & 0 & -6 & 3 & -1 \\ 0 & 0 & 1 & 4 & -2 & 1 \end{array}\right]$$
> Step 4. The left side is $I$, so
> $$A^{-1} = \begin{bmatrix} 13 & -6 & 2 \\ -6 & 3 & -1 \\ 4 & -2 & 1 \end{bmatrix}$$
> Check: multiplying out gives $AA^{-1} = I$.

## Isomorphism
An isomorphism is an invertible linear transformation. It shows that two spaces are the same space, with different names for the vectors.

### Definition
Two vector spaces $V$ and $W$ are *isomorphic* if there exists an invertible linear transformation between them. We write
$$V \cong W$$
Such a transformation is called an *isomorphism*.

### Fundamental theorem
For finite-dimensional vector spaces,
$$V \cong W \iff \dim V = \dim W$$

For example,
$$P_4 \cong \mathbb{R}^5$$
because both have dimension 5. Similarly,
$$P_5 \cong M_{2 \times 3} \cong \mathbb{R}^6$$
because all three have dimension 6.

- *Construct an isomorphism*
> [!example]- Example 12: find an isomorphism $T: P_5 \to M_{2 \times 3}$
> Step 1. Check the dimensions. $\dim P_5 = 6 = \dim M_{2 \times 3}$, so an isomorphism exists.
> Step 2. Send the coefficients of $p$ into the entries of the matrix, in order:
> $$T(a + bt + ct^2 + dt^3 + et^4 + ft^5) = \begin{bmatrix} a & b & c \\ d & e & f \end{bmatrix}$$
> Step 3. $T$ is linear, since adding or scaling polynomials acts on the coefficients one by one, just like on matrix entries.
> Step 4. Its inverse reads the entries back as coefficients:
> $$T^{-1}\left(\begin{bmatrix} a & b & c \\ d & e & f \end{bmatrix}\right) = a + bt + ct^2 + dt^3 + et^4 + ft^5$$
> Since $T$ has an inverse, it is an isomorphism.

- *Values at three points*
> [!example]- Example 13: let $T: P_2 \to \mathbb{R}^3$, $T(p) = (p(0), p(1), p(2))$. Show $T$ is an isomorphism, and find the $p$ with $T(p) = (1, 3, 7)$
> Step 1. $T$ is linear, since the value of a sum or a multiple at a point is the sum or multiple of the values.
> Step 2. Find its matrix in the standard bases. $T(1) = (1, 1, 1)$, $T(t) = (0, 1, 2)$ and $T(t^2) = (0, 1, 4)$, so
> $$A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{bmatrix}$$
> Step 3. $A$ is square and full rank, so $T$ is invertible and is an isomorphism.
> Step 4. Find $T^{-1}(1, 3, 7)$. Write $p = a + bt + ct^2$:
> $$\begin{cases} p(0) = a = 1 \\ p(1) = a + b + c = 3 \\ p(2) = a + 2b + 4c = 7 \end{cases}$$
> With $a = 1$, this leaves $b + c = 2$ and $2b + 4c = 6$, so $c = 1$ and $b = 1$. Hence
> $$p = 1 + t + t^2$$
> Check: $p(0) = 1$, $p(1) = 3$, $p(2) = 7$.

---
A linear transformation is a rule between vector spaces, and once we pick ordered bases it becomes a matrix we can compute with.

Next, we'll pack a square matrix into one number, the determinant, that tells whether it can be undone.
