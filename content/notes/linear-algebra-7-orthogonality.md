---
title: 'Linear Algebra (7): Orthogonality'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 7
draft: false
---

In the [[linear-algebra-6-inner-products|last note]], we used the inner product to define length, angle and orthogonality between two vectors. This note takes orthogonality from two vectors to whole sets, subspaces and matrices.

We'll cover orthogonal and orthonormal sets, orthogonal bases, orthogonal matrices, orthogonal complements and projections. 

---
As mentioned in the [[linear-algebra-6-inner-products#Orthogonal|last note]], two vectors are orthogonal when their inner product is 0. For the dot product, $\mathbf{u} \perp \mathbf{v}$ means $\mathbf{u} \cdot \mathbf{v} = 0$. The first thing this gives us is the Pythagorean theorem.

## Pythagorean theorem
If $\mathbf{u} \perp \mathbf{v}$, then
$$\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$$

**Proof**
$$
\begin{aligned}
\|\mathbf{u} + \mathbf{v}\|^2 &= (\mathbf{u} + \mathbf{v}) \cdot (\mathbf{u} + \mathbf{v}) \\
&= \mathbf{u} \cdot \mathbf{u} + \mathbf{u} \cdot \mathbf{v} + \mathbf{v} \cdot \mathbf{u} + \mathbf{v} \cdot \mathbf{v} \\
&= \|\mathbf{u}\|^2 + 2(\mathbf{u} \cdot \mathbf{v}) + \|\mathbf{v}\|^2 \\
&= \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2
\end{aligned}
$$

The converse also holds.
$$\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 \iff \mathbf{u} \perp \mathbf{v}$$

> [!example]- Example 1: check the theorem for $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v} = (1, -1, 2)$
> $$\mathbf{u} \cdot \mathbf{v} = 1 - 1 + 0 = 0, \quad \text{so } \mathbf{u} \perp \mathbf{v}$$
> $$\|\mathbf{u}\|^2 = 2, \qquad \|\mathbf{v}\|^2 = 6$$
> $$\mathbf{u} + \mathbf{v} = (2, 0, 2), \qquad \|\mathbf{u} + \mathbf{v}\|^2 = 8 = 2 + 6 \ \checkmark$$

## Orthogonal set

### Definition
A set of vectors
$$S = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k\}$$
is an *orthogonal set* if **every pair of distinct vectors is orthogonal**.
$$\mathbf{u}_i \cdot \mathbf{u}_j = 0 \quad \text{whenever } i \ne j$$

For three vectors, we must check all three combinations.
$$
\begin{aligned}
\mathbf{u}_1 \cdot \mathbf{u}_2 &= 0 \\
\mathbf{u}_1 \cdot \mathbf{u}_3 &= 0 \\
\mathbf{u}_2 \cdot \mathbf{u}_3 &= 0
\end{aligned}
$$

> [!example]- Example 2 (Orthogonal): is $\{(1, 1, 0),\ (1, -1, 0),\ (0, 0, 1)\}$ orthogonal?
> $$\mathbf{u}_1 \cdot \mathbf{u}_2 = 1 - 1 + 0 = 0, \qquad \mathbf{u}_1 \cdot \mathbf{u}_3 = 0, \qquad \mathbf{u}_2 \cdot \mathbf{u}_3 = 0$$
> All three pairs give 0, so yes.

```python
import numpy as np

u1 = np.array([1, 1, 0])
u2 = np.array([1, -1, 0])
u3 = np.array([0, 0, 1])

U = np.column_stack([u1, u2, u3])      # vectors as columns
G = U.T @ U                            # entry (i, j) = u_i . u_j
np.allclose(G, np.diag(np.diag(G)))    # True: off-diagonal all 0, so orthogonal
```

## Orthonormal set
The word orthonormal combines two conditions.
- **Orthogonal:** every pair of distinct vectors is perpendicular.
- **Normal:** every vector has length 1.

### Definition
A set
$$S = \{\mathbf{q}_1, \dots, \mathbf{q}_k\}$$
is **orthonormal** if
$$\mathbf{q}_i \cdot \mathbf{q}_j = \begin{cases} 1, & i = j \\ 0, & i \ne j \end{cases}$$

### How to normalize a vector
Given any nonzero vector $\mathbf{u}$, divide it by its length.
$$\mathbf{q} = \frac{\mathbf{u}}{\|\mathbf{u}\|}$$
Normalizing every vector of an orthogonal set (with no zero vector) gives an orthonormal set.

> [!example]- Example 3: normalize $\{(1, 1, 0),\ (1, -1, 0),\ (0, 0, 1)\}$
> $$\|\mathbf{u}_1\| = \sqrt{2}, \qquad \|\mathbf{u}_2\| = \sqrt{2}, \qquad \|\mathbf{u}_3\| = 1$$
> $$\mathbf{q}_1 = \left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}, 0\right), \qquad \mathbf{q}_2 = \left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}, 0\right), \qquad \mathbf{q}_3 = (0, 0, 1)$$
> Each $\mathbf{q}_i$ has length 1 and the pairs are still orthogonal, so the set is orthonormal.

```python
import numpy as np

U = np.column_stack([[1, 1, 0], [1, -1, 0], [0, 0, 1]])
Q = U / np.linalg.norm(U, axis=0)          # normalize every column
np.allclose(Q.T @ Q, np.eye(Q.shape[1]))   # True: Q^T Q = I, so orthonormal
```

## Linear independence
Suppose
$$S = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k\}$$
is *an orthogonal set of nonzero vector*s in $\mathbb{R}^n$. Then $S$ is linearly independent.

Recall the *definition of linear independence*. If
$$c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0},$$
then we must show that
$$c_1 = c_2 = \cdots = c_k = 0$$

### Proofs 
Suppose
$$c_1\mathbf{u}_1 + \cdots + c_k\mathbf{u}_k = \mathbf{0}$$
For any $j \in \{1, \dots, k\}$, taking the dot product of both sides with $\mathbf{u}_j$, we obtain
$$
\begin{aligned}
\mathbf{0} \cdot \mathbf{u}_j &= (c_1\mathbf{u}_1 + \cdots + c_k\mathbf{u}_k) \cdot \mathbf{u}_j \\
0 &= c_1(\mathbf{u}_1 \cdot \mathbf{u}_j) + c_2(\mathbf{u}_2 \cdot \mathbf{u}_j) + \cdots + c_j(\mathbf{u}_j \cdot \mathbf{u}_j) + \cdots + c_k(\mathbf{u}_k \cdot \mathbf{u}_j) \\
&\text{Since } \mathbf{u}_i \cdot \mathbf{u}_j = 0 \text{ when } i \ne j \text{ in an orthogonal set,} \\
0 &= c_j(\mathbf{u}_j \cdot \mathbf{u}_j) \\
0 &= c_j\|\mathbf{u}_j\|^2
\end{aligned}
$$

Since $\mathbf{u}_j \ne \mathbf{0}$, we have $\|\mathbf{u}_j\|^2 > 0$. Hence $c_j = 0$.

Since **$j$ was arbitrary**,
$$c_1 = \cdots = c_k = 0$$
Therefore, $S$ is linearly independent.

"nonzero" matters because *the zero vector is orthogonal to every vector, so it can sit in an orthogonal set and still make the set dependent*.

Similarly,  **Every orthonormal set is linearly independent**.

However, **the converse is false**: independent vectors don't have to be orthogonal or orthonormal.

## Orthogonal Basis 

### Definition
Recall that *a basis of a vector space $W$* must satisfy two conditions.
1. The vectors are linearly independent.
2. The vectors span $W$.

An **orthogonal basis** satisfies one more condition.
3. The vectors are pairwise orthogonal.

An **orthonormal basis** also requires every vector to have length 1.

### How to prove an orthogonal / orthonormal set is a basis
Since we already proved that orthogonal nonzero vectors are linearly independent, **every orthogonal / orthonormal set of $k$ nonzero vectors in a $k$-dimensional space $W$ is a basis of $W$**. 

### Expansion using basis
Suppose
$$B = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k\}$$
is an orthogonal basis of $W$, and $\mathbf{x} \in W$. Since $B$ is a basis, we can write
$$\mathbf{x} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k$$
The question is how to find the coefficients. 

**Derivation**
Take $k = 3$, so $\mathbf{x} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3$. Take the dot product of both sides with $\mathbf{u}_1$.
$$
\begin{aligned}
\mathbf{x} \cdot \mathbf{u}_1 &= (c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3) \cdot \mathbf{u}_1 \\
\mathbf{x} \cdot \mathbf{u}_1 &= c_1(\mathbf{u}_1 \cdot \mathbf{u}_1) + c_2(\mathbf{u}_2 \cdot \mathbf{u}_1) + c_3(\mathbf{u}_3 \cdot \mathbf{u}_1) \\
&\text{Since } \mathbf{u}_2 \cdot \mathbf{u}_1 = \mathbf{u}_3 \cdot \mathbf{u}_1 = 0 \text{ in an orthogonal set,} \\
\mathbf{x} \cdot \mathbf{u}_1 &= c_1(\mathbf{u}_1 \cdot \mathbf{u}_1)
\end{aligned}
$$
Therefore,
$$c_1 = \frac{\mathbf{x} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}$$
Similarly,
$$c_2 = \frac{\mathbf{x} \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}, \qquad c_3 = \frac{\mathbf{x} \cdot \mathbf{u}_3}{\mathbf{u}_3 \cdot \mathbf{u}_3}$$
This is the same trick as the linear independence proof, with $\mathbf{x}$ in place of $\mathbf{0}$.

**General formula**
$$c_i = \frac{\mathbf{x} \cdot \mathbf{u}_i}{\mathbf{u}_i \cdot \mathbf{u}_i} = \frac{\mathbf{x} \cdot \mathbf{u}_i}{\|\mathbf{u}_i\|^2}$$
Hence,
$$\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \frac{\mathbf{x} \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}\mathbf{u}_2 + \cdots + \frac{\mathbf{x} \cdot \mathbf{u}_k}{\mathbf{u}_k \cdot \mathbf{u}_k}\mathbf{u}_k$$
This is known as the **orthogonal expansion** of $\mathbf{x}$.

> [!example]- Example 4: express $\mathbf{x} = (4, 0, 1)$ in the orthogonal basis $\mathbf{u}_1 = (1, 1, 0)$, $\mathbf{u}_2 = (1, -1, 2)$, $\mathbf{u}_3 = (1, -1, -1)$
> $$c_1 = \frac{\mathbf{x} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1} = \frac{4}{2} = 2$$
> $$c_2 = \frac{\mathbf{x} \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2} = \frac{6}{6} = 1$$
> $$c_3 = \frac{\mathbf{x} \cdot \mathbf{u}_3}{\mathbf{u}_3 \cdot \mathbf{u}_3} = \frac{3}{3} = 1$$
> $$\mathbf{x} = 2\mathbf{u}_1 + \mathbf{u}_2 + \mathbf{u}_3 = (2, 2, 0) + (1, -1, 2) + (1, -1, -1) = (4, 0, 1) \ \checkmark$$

#### Orthonormal basis
Since $\mathbf{q}_i \cdot \mathbf{q}_i = 1$, 
$$c_i = \mathbf{x} \cdot \mathbf{q}_i$$
Therefore,
$$\mathbf{x} = (\mathbf{x} \cdot \mathbf{q}_1)\mathbf{q}_1 + (\mathbf{x} \cdot \mathbf{q}_2)\mathbf{q}_2 + \cdots + (\mathbf{x} \cdot \mathbf{q}_k)\mathbf{q}_k$$

**Parseval's identity:** if $\{\mathbf{q}_1, \dots, \mathbf{q}_k\}$ is an orthonormal basis of $W$ and $\mathbf{x} \in W$, then
$$\|\mathbf{x}\|^2 = (\mathbf{x} \cdot \mathbf{q}_1)^2 + (\mathbf{x} \cdot \mathbf{q}_2)^2 + \cdots + (\mathbf{x} \cdot \mathbf{q}_k)^2$$

> [!example]- Example 5: normalize the basis from Example 4 and express $\mathbf{x} = (4, 0, 1)$ in it
> $$\mathbf{q}_1 = \tfrac{1}{\sqrt{2}}(1, 1, 0), \qquad \mathbf{q}_2 = \tfrac{1}{\sqrt{6}}(1, -1, 2), \qquad \mathbf{q}_3 = \tfrac{1}{\sqrt{3}}(1, -1, -1)$$
> $$\mathbf{x} \cdot \mathbf{q}_1 = \frac{4}{\sqrt{2}} = 2\sqrt{2}, \qquad \mathbf{x} \cdot \mathbf{q}_2 = \frac{6}{\sqrt{6}} = \sqrt{6}, \qquad \mathbf{x} \cdot \mathbf{q}_3 = \frac{3}{\sqrt{3}} = \sqrt{3}$$
> $$[\mathbf{x}]_Q = \begin{pmatrix} 2\sqrt{2} \\ \sqrt{6} \\ \sqrt{3} \end{pmatrix}$$
> Parseval check: $(2\sqrt{2})^2 + (\sqrt{6})^2 + (\sqrt{3})^2 = 8 + 6 + 3 = 17 = 4^2 + 0^2 + 1^2 = \|\mathbf{x}\|^2 \ \checkmark$

### Matrix form
Put the basis vectors as the columns of $A$, so $\mathbf{x} = A\mathbf{c}$.

#### $A^TA$
$A^TA$ holds every dot product at once.
$$A^TA = \begin{pmatrix} \mathbf{u}_1^T \\ \mathbf{u}_2^T \\ \mathbf{u}_3^T \end{pmatrix} \begin{pmatrix} \mathbf{u}_1 & \mathbf{u}_2 & \mathbf{u}_3 \end{pmatrix} = \begin{pmatrix} \mathbf{u}_1 \cdot \mathbf{u}_1 & \mathbf{u}_1 \cdot \mathbf{u}_2 & \mathbf{u}_1 \cdot \mathbf{u}_3 \\ \mathbf{u}_2 \cdot \mathbf{u}_1 & \mathbf{u}_2 \cdot \mathbf{u}_2 & \mathbf{u}_2 \cdot \mathbf{u}_3 \\ \mathbf{u}_3 \cdot \mathbf{u}_1 & \mathbf{u}_3 \cdot \mathbf{u}_2 & \mathbf{u}_3 \cdot \mathbf{u}_3 \end{pmatrix}$$
If the columns are **orthogonal**, **everything off the diagonal is 0**:
$$A^TA = \begin{pmatrix} \mathbf{u}_1 \cdot \mathbf{u}_1 & 0 & 0 \\ 0 & \mathbf{u}_2 \cdot \mathbf{u}_2 & 0 \\ 0 & 0 & \mathbf{u}_3 \cdot \mathbf{u}_3 \end{pmatrix}$$
If the columns are **orthonormal**, **the diagonal is all 1s, so $A^TA = I$**.

Multiplying $\mathbf{x} = A\mathbf{c}$ by $A^T$ gives every coefficient at once:
$$\mathbf{c} = (A^TA)^{-1}A^T\mathbf{x}$$
This is the same as $c_i = \dfrac{\mathbf{x} \cdot \mathbf{u}_i}{\mathbf{u}_i \cdot \mathbf{u}_i}$. 

#### $A^{-1} = A^T$
$A^{-1} = A^T$ **when $A$ is square and its columns are orthonormal**. 

$$A^TA = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = I$$
So $A^T$ is the inverse of $A$, and $\mathbf{c} = A^T\mathbf{x}$. 

```python
import numpy as np

u1 = np.array([1, 1, 0])
u2 = np.array([1, -1, 2])
u3 = np.array([1, -1, -1])
x = np.array([4, 0, 1])

A = np.column_stack([u1, u2, u3])         # basis vectors as columns
A.T @ A                                   # diag(2, 6, 3): every u_i . u_j
c = np.linalg.solve(A, x)                 # (2, 1, 1), coordinates of x

Q = A / np.linalg.norm(A, axis=0)         # orthonormal columns
Q.T @ x                                   # (2√2, √6, √3), no solving needed
np.allclose(Q.T @ Q, np.eye(3))           # True, so Q^{-1} = Q^T
```

## Orthogonal complement

### Definition
Suppose $W$ is a subspace of $\mathbb{R}^n$. The orthogonal complement of $W$ is
$$W^\perp = \{\mathbf{x} \in \mathbb{R}^n : \mathbf{x} \cdot \mathbf{w} = 0 \text{ for every } \mathbf{w} \in W\}$$

$W^\perp$ **contains all vectors perpendicular to the entire subspace $W$**.

| $W$ in $\mathbb{R}^3$ | $W^\perp$ |
|---|---|
| A line through the origin | The plane perpendicular to it |
| A plane through the origin | The line perpendicular to it |
| $\mathbb{R}^3$ | $\{\mathbf{0}\}$ |
| $\{\mathbf{0}\}$ | $\mathbb{R}^3$ |

### How to find $W^\perp$
If $W = \text{span}\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$, then
$$\mathbf{x} \in W^\perp \iff \mathbf{x} \cdot \mathbf{u}_i = 0 \text{ for every } i$$
We only need to check the spanning vectors, because every $\mathbf{w} \in W$ is a combination of them:
$$\mathbf{x} \cdot (c_1\mathbf{u}_1 + \cdots + c_k\mathbf{u}_k) = c_1(\mathbf{x} \cdot \mathbf{u}_1) + \cdots + c_k(\mathbf{x} \cdot \mathbf{u}_k) = 0$$
So put $\mathbf{u}_1, \dots, \mathbf{u}_k$ as the rows of a matrix $A$, and $W^\perp = \text{Nul}\,A$.

> [!example]- Example 6: find a basis for $W^\perp$, where $W = \text{span}\{(1, 1, 0, 0),\ (0, 1, 1, 0)\}$
> Put the spanning vectors in $A$ as rows, so $W^\perp = \text{Nul}\, A$:
> $$A = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \end{bmatrix}$$
> Row reduce $A$ (the right side of $A\mathbf{x} = \mathbf{0}$ stays 0):
> $$\begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \end{bmatrix} \xrightarrow{R_1 - R_2} \begin{bmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 1 & 0 \end{bmatrix}$$
> The pivots are in columns 1 and 2, so $x_3$ and $x_4$ are free:
> $$
> \begin{aligned}
> x_1 - x_3 &= 0 \\
> x_2 + x_3 &= 0
> \end{aligned}
> $$
> So $x_1 = x_3$ and $x_2 = -x_3$. Write $\mathbf{x}$ in terms of the free variables:
> $$\mathbf{x} = \begin{bmatrix} x_3 \\ -x_3 \\ x_3 \\ x_4 \end{bmatrix} = x_3\begin{bmatrix} 1 \\ -1 \\ 1 \\ 0 \end{bmatrix} + x_4\begin{bmatrix} 0 \\ 0 \\ 0 \\ 1 \end{bmatrix}$$
> A basis for $W^\perp$ is $\{(1, -1, 1, 0),\ (0, 0, 0, 1)\}$.
>
> Check: $(1, -1, 1, 0) \cdot (1, 1, 0, 0) = 0$ and $(1, -1, 1, 0) \cdot (0, 1, 1, 0) = 0$, and $\dim W + \dim W^\perp = 2 + 2 = 4$.

```python
import numpy as np
from scipy.linalg import null_space

u1 = np.array([1, 1, 0, 0])
u2 = np.array([0, 1, 1, 0])

A = np.array([u1, u2])     # spanning vectors as rows
null_space(A)              # columns (1,-1,1,0)/√3 and (0,0,0,1): orthonormal basis of W-perp
```

### Properties
For any subspace $W$ of $\mathbb{R}^n$,
- $\dim W + \dim W^\perp = n$
- $W \cap W^\perp = \{\mathbf{0}\}$
- $(W^\perp)^\perp = W$
- Every $\mathbf{x} \in \mathbb{R}^n$ splits **uniquely into one vector in $W$ plus one vector in $W^\perp$**.

### Four fundamental subspaces
For an $m \times n$ matrix $A$,
$$\text{Nul}\,A = (\text{Row}\,A)^\perp, \qquad \text{Nul}\,A^T = (\text{Col}\,A)^\perp$$

| Subspace | Orthogonal complement | Lives in |
|---|---|---|
| $\text{Row}\,A$ | $\text{Nul}\,A$ | $\mathbb{R}^n$ |
| $\text{Col}\,A$ | $\text{Nul}\,A^T$ | $\mathbb{R}^m$ |

#### Proof: $\text{Nul}\,A = (\text{Row}\,A)^\perp$
Let $A$ have rows $\mathbf{r}_1, \dots, \mathbf{r}_m$. Each entry of $A\mathbf{x}$ is one row dotted with $\mathbf{x}$:
$$A\mathbf{x} = \begin{bmatrix} \mathbf{r}_1 \cdot \mathbf{x} \\ \mathbf{r}_2 \cdot \mathbf{x} \\ \vdots \\ \mathbf{r}_m \cdot \mathbf{x} \end{bmatrix}$$

##### If $\mathbf{x}$ is in $\text{Nul}\,A$, then $\mathbf{x}$ is orthogonal to $\text{Row}\,A$
1. $\mathbf{x}$ is in $\text{Nul}\,A$, so $A\mathbf{x} = \mathbf{0}$.
2. Every entry of $A\mathbf{x}$ is 0, so $\mathbf{r}_i \cdot \mathbf{x} = 0$ for every row.
3. Any $\mathbf{w}$ in $\text{Row}\,A$ is a combination of the rows, $\mathbf{w} = c_1\mathbf{r}_1 + \cdots + c_m\mathbf{r}_m$. So
$$
\begin{aligned}
\mathbf{x} \cdot \mathbf{w} &= \mathbf{x} \cdot (c_1\mathbf{r}_1 + c_2\mathbf{r}_2 + \cdots + c_m\mathbf{r}_m) \\
\mathbf{x} \cdot \mathbf{w} &= c_1(\mathbf{x} \cdot \mathbf{r}_1) + c_2(\mathbf{x} \cdot \mathbf{r}_2) + \cdots + c_m(\mathbf{x} \cdot \mathbf{r}_m) \\
\mathbf{x} \cdot \mathbf{w} &= c_1(0) + c_2(0) + \cdots + c_m(0) \\
\mathbf{x} \cdot \mathbf{w} &= 0
\end{aligned}
$$
4. So $\mathbf{x}$ is orthogonal to every vector in $\text{Row}\,A$, which means $\mathbf{x} \in (\text{Row}\,A)^\perp$.

##### If $\mathbf{x}$ is orthogonal to $\text{Row}\,A$, then $\mathbf{x}$ is in $\text{Nul}\,A$
1. Each row $\mathbf{r}_i$ is in $\text{Row}\,A$, so $\mathbf{r}_i \cdot \mathbf{x} = 0$ for every row.
2. These dot products are exactly the entries of $A\mathbf{x}$, so
$$A\mathbf{x} = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} = \mathbf{0}$$
3. So $\mathbf{x} \in \text{Nul}\,A$.

Both directions hold, so $\text{Nul}\,A = (\text{Row}\,A)^\perp$.

## Projection
The orthogonal complement says every vector splits into a piece in $W$ and a piece in $W^\perp$. **Projection is how we find those two pieces**.

### Projection onto a line
For a nonzero vector $\mathbf{u}$, the projection of $\mathbf{x}$ onto the line spanned by $\mathbf{u}$ is
$$\text{proj}_{\mathbf{u}}\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}$$
The leftover piece $\mathbf{z} = \mathbf{x} - \text{proj}_{\mathbf{u}}\mathbf{x}$ is orthogonal to $\mathbf{u}$.

![LA - projection onto a line](/images/linear-algebra/la-projection-onto-a-line.png)

The projection is some multiple $c\mathbf{u}$, and the leftover $\mathbf{x} - c\mathbf{u}$ must be orthogonal to $\mathbf{u}$.
$$
\begin{aligned}
(\mathbf{x} - c\mathbf{u}) \cdot \mathbf{u} &= 0 \\
\mathbf{x} \cdot \mathbf{u} - c(\mathbf{u} \cdot \mathbf{u}) &= 0 \\
c &= \frac{\mathbf{x} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}
\end{aligned}
$$

This is the same coefficient as in the [[#Expansion using basis|orthogonal expansion]].

> [!example]- Example 7: project $\mathbf{x} = (3, 1)$ onto $\mathbf{u} = (1, 1)$
> $$\text{proj}_{\mathbf{u}}\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u} = \frac{4}{2}(1, 1) = (2, 2)$$
> $$\mathbf{z} = \mathbf{x} - \text{proj}_{\mathbf{u}}\mathbf{x} = (1, -1), \qquad \mathbf{z} \cdot \mathbf{u} = 1 - 1 = 0 \ \checkmark$$
> The distance from $\mathbf{x}$ to the line is $\|\mathbf{z}\| = \sqrt{2}$.

```python
import numpy as np

x = np.array([3, 1])
u = np.array([1, 1])

proj = (x @ u) / (u @ u) * u    # (2, 2)
z = x - proj                    # (1, -1)
```

### Projection onto a subspace
Let $W$ be a subspace with an orthogonal basis $\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$. Every $\mathbf{x}$ can be written uniquely as
$$\mathbf{x} = \hat{\mathbf{x}} + \mathbf{z}, \qquad \hat{\mathbf{x}} \in W, \quad \mathbf{z} \in W^\perp$$
where $\hat{\mathbf{x}}$ is the sum of the projections onto each basis vector:
$$\hat{\mathbf{x}} = \text{proj}_W\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{x} \cdot \mathbf{u}_k}{\mathbf{u}_k \cdot \mathbf{u}_k}\mathbf{u}_k$$

![LA - projection onto a subspace](/images/linear-algebra/la-projection-onto-a-subspace.png)

If $\mathbf{x}$ is already in $W$, then $\text{proj}_W\mathbf{x} = \mathbf{x}$, which is the orthogonal expansion.

If the basis is orthonormal and $Q$ has those vectors as columns,
$$\text{proj}_W\mathbf{x} = QQ^T\mathbf{x}$$

> [!example]- Example 8: project $\mathbf{x} = (4, 0, 1)$ onto $W = \text{span}\{(1, 1, 0),\ (1, -1, 2)\}$
> Let $\mathbf{u}_1 = (1, 1, 0)$ and $\mathbf{u}_2 = (1, -1, 2)$.
>
> Step 1: check the basis is orthogonal
> $$\mathbf{u}_1 \cdot \mathbf{u}_2 = 1 - 1 + 0 = 0$$
> So we can use the projection formula.
>
> Step 2: project onto $\mathbf{u}_1$
> $$\text{proj}_{\mathbf{u}_1}\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\,\mathbf{u}_1 = \frac{4}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix}$$
>
> Step 3: project onto $\mathbf{u}_2$
> $$\text{proj}_{\mathbf{u}_2}\mathbf{x} = \frac{\mathbf{x} \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}\,\mathbf{u}_2 = \frac{6}{6}\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix}$$
>
> Step 4: add them together
> $$\hat{\mathbf{x}} = \text{proj}_W\mathbf{x} = \begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix} + \begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \\ 2 \end{bmatrix}$$
>
> Step 5: find the piece in $W^\perp$
> $$\mathbf{z} = \mathbf{x} - \hat{\mathbf{x}} = \begin{bmatrix} 4 \\ 0 \\ 1 \end{bmatrix} - \begin{bmatrix} 3 \\ 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ -1 \end{bmatrix}$$
> Check: $\mathbf{z} \cdot \mathbf{u}_1 = 1 - 1 + 0 = 0$ and $\mathbf{z} \cdot \mathbf{u}_2 = 1 + 1 - 2 = 0$, so $\mathbf{z} \in W^\perp$.

```python
import numpy as np

x = np.array([4, 0, 1])
u1 = np.array([1, 1, 0])
u2 = np.array([1, -1, 2])
A = np.column_stack([u1, u2])                # basis of W as columns (any basis works)

Q, R = np.linalg.qr(A)                       # orthonormal basis of W
x_hat = Q @ Q.T @ x                          # (3, 1, 2), projection onto W
z = x - x_hat                                # (1, -1, -1), piece in W-perp
```

### Best approximation
From above, every $\mathbf{x}$ can be decomposed into a piece in $W$ and a piece in $W^\perp$:
$$\mathbf{x} = \hat{\mathbf{x}} + \mathbf{z}, \qquad \hat{\mathbf{x}} = \text{proj}_W\mathbf{x} \in W, \quad \mathbf{z} = \mathbf{x} - \hat{\mathbf{x}} \in W^\perp$$

**The projection $\hat{\mathbf{x}}$ is the closest point in $W$ to $\mathbf{x}$**. For every other $\mathbf{w} \in W$,
$$\|\mathbf{x} - \hat{\mathbf{x}}\| < \|\mathbf{x} - \mathbf{w}\|$$

Proof: take any $\mathbf{w} \in W$ with $\mathbf{w} \ne \hat{\mathbf{x}}$.
$$
\begin{aligned}
\mathbf{x} - \mathbf{w} &= (\mathbf{x} - \hat{\mathbf{x}}) + (\hat{\mathbf{x}} - \mathbf{w}) \\
\mathbf{x} - \mathbf{w} &= \mathbf{z} + (\hat{\mathbf{x}} - \mathbf{w}) \\
&\text{Since } \mathbf{z} \in W^\perp \text{ and } \hat{\mathbf{x}} - \mathbf{w} \in W \text{, they are orthogonal. By the Pythagorean theorem,} \\
\|\mathbf{x} - \mathbf{w}\|^2 &= \|\mathbf{z}\|^2 + \|\hat{\mathbf{x}} - \mathbf{w}\|^2 \\
&\text{Since } \mathbf{w} \ne \hat{\mathbf{x}} \text{, } \|\hat{\mathbf{x}} - \mathbf{w}\|^2 > 0 \text{,} \\
\|\mathbf{x} - \mathbf{w}\|^2 &> \|\mathbf{z}\|^2 = \|\mathbf{x} - \hat{\mathbf{x}}\|^2
\end{aligned}
$$

---
We have taken orthogonality from two vectors to sets, bases, matrices and subspaces, and used it to project onto a subspace. 

Identifying an orthogonal basis is easy, but **finding one is not**. Next, we'll cover Gram–Schmidt, which builds an orthogonal basis from any basis using projections, QR factorization, which is Gram–Schmidt in matrix form, and least squares.
