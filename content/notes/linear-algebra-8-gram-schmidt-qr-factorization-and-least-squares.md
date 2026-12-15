---
title: 'Linear Algebra (8): Gram–Schmidt, QR factorization, and least squares'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 8
draft: false
---

Previously, we saw how powerful the [[linear-algebra-7-orthogonality#Orthogonal Basis|orthogonal or orthonormal bases]] are. But every one of those formulas assumed we already had an orthogonal basis. This note shows how to build one, and what to do with it.

We'll cover Gram–Schmidt, QR factorization, and least squares.

---
## Gram-Schmidt
Most bases we meet are not orthogonal. **Gram–Schmidt turns any basis into an orthogonal one**, using projection formulas from the [[linear-algebra-7-orthogonality#Projection|last note]].

Suppose we have a basis $\{\mathbf{a}_1, \mathbf{a}_2, \dots, \mathbf{a}_k\}$ whose vectors are linearly independent but not necessarily orthogonal. We want another basis $\{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k\}$ such that:
1. The vectors are *mutually orthogonal*.
2. *They span exactly the same subspace*.
3. We can *normalize them* to get an orthonormal basis.

$$\text{LI basis} \xrightarrow{\text{Gram–Schmidt}} \text{orthogonal basis} \xrightarrow{\text{normalize}} \text{orthonormal basis}$$

### The process

#### First vector
Keep it as it is.
$$\mathbf{u}_1 = \mathbf{a}_1$$

#### Second vector
**We want $\mathbf{u}_2 \perp \mathbf{u}_1$**, and we know from [[linear-algebra-7-orthogonality#Projection onto a line|projection onto a line]] that $\mathbf{a}_2 - \text{proj}_{\mathbf{u}_1}\mathbf{a}_2$ is orthogonal to $\mathbf{u}_1$:
$$
\begin{aligned}
\mathbf{u}_2 &= \mathbf{a}_2 - \text{proj}_{\mathbf{u}_1}\mathbf{a}_2 \\
\mathbf{u}_2 &= \mathbf{a}_2 - \frac{\mathbf{a}_2 \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1
\end{aligned}
$$

![Figure: Gram–Schmidt in $\mathbb{R}^2$.](/images/linear-algebra/la-gram-schmidt-in-r2.png)
*Figure: Gram–Schmidt in $\mathbb{R}^2$.* 

#### Third vector
**We want $\mathbf{u}_3 \perp \mathbf{u}_1$ and $\mathbf{u}_3 \perp \mathbf{u}_2$**, which means $\mathbf{u}_3$ is orthogonal to $W = \text{span}\{\mathbf{u}_1, \mathbf{u}_2\}$. From [[linear-algebra-7-orthogonality#Projection onto a subspace|projection onto a subspace]], $\mathbf{a}_3 - \text{proj}_W\mathbf{a}_3$ is in $W^\perp$:
$$
\begin{aligned}
\mathbf{u}_3 &= \mathbf{a}_3 - \text{proj}_W\mathbf{a}_3 \\
&\text{Since } \mathbf{u}_1, \mathbf{u}_2 \text{ is an orthogonal basis of } W \text{, } \text{proj}_W\mathbf{a}_3 = \text{proj}_{\mathbf{u}_1}\mathbf{a}_3 + \text{proj}_{\mathbf{u}_2}\mathbf{a}_3 \text{,} \\
\mathbf{u}_3 &= \mathbf{a}_3 - (\text{proj}_{\mathbf{u}_1}\mathbf{a}_3 + \text{proj}_{\mathbf{u}_2}\mathbf{a}_3) \\
\mathbf{u}_3 &= \mathbf{a}_3 - \frac{\mathbf{a}_3 \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 - \frac{\mathbf{a}_3 \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}\mathbf{u}_2
\end{aligned}
$$

In the figure, the two projections onto $\mathbf{u}_1$ and $\mathbf{u}_2$ add up to $\text{proj}_W\mathbf{a}_3$, the shadow of $\mathbf{a}_3$ on $W$. What is left, moved back to the origin, is $\mathbf{u}_3$.

![Figure: the third vector in $\mathbb{R}^3$.](/images/linear-algebra/la-gram-schmidt-third-vector.png)
*Figure: the third vector in $\mathbb{R}^3$.* 

#### Fourth vector
Similarly, 
$$
\begin{aligned}
\mathbf{u}_4 = \mathbf{a}_4 &- \frac{\mathbf{a}_4 \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 \\
&- \frac{\mathbf{a}_4 \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}\mathbf{u}_2 \\
&- \frac{\mathbf{a}_4 \cdot \mathbf{u}_3}{\mathbf{u}_3 \cdot \mathbf{u}_3}\mathbf{u}_3
\end{aligned}
$$

#### $k$-th vector
Subtract one projection for every vector we already have.
$$\mathbf{u}_k = \mathbf{a}_k - \frac{\mathbf{a}_k \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 - \frac{\mathbf{a}_k \cdot \mathbf{u}_2}{\mathbf{u}_2 \cdot \mathbf{u}_2}\mathbf{u}_2 - \cdots - \frac{\mathbf{a}_k \cdot \mathbf{u}_{k-1}}{\mathbf{u}_{k-1} \cdot \mathbf{u}_{k-1}}\mathbf{u}_{k-1}$$

#### Normalize
For an orthonormal basis, divide each vector by its length.
$$\mathbf{q}_i = \frac{\mathbf{u}_i}{\|\mathbf{u}_i\|}$$

Tip: **we can scale any $\mathbf{u}_i$ before moving on**. Scaling does not change orthogonality or the span.

> [!example]- Example 1: find an orthogonal and an orthonormal basis for $\text{span}\{(1, 1, 0),\ (1, 0, 1),\ (0, 1, 1)\}$
> Let $\mathbf{a}_1 = (1, 1, 0)$, $\mathbf{a}_2 = (1, 0, 1)$ and $\mathbf{a}_3 = (0, 1, 1)$.
>
> Step 1: first vector
> $$\mathbf{u}_1 = \mathbf{a}_1 = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}$$
>
> Step 2: second vector. $\mathbf{a}_2 \cdot \mathbf{u}_1 = 1$ and $\mathbf{u}_1 \cdot \mathbf{u}_1 = 2$.
> $$\mathbf{u}_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 1/2 \\ -1/2 \\ 1 \end{bmatrix}$$
> Scale by 2 to clear the fractions: $\mathbf{u}_2 = (1, -1, 2)$.
>
> Step 3: third vector. $\mathbf{a}_3 \cdot \mathbf{u}_1 = 1$, $\mathbf{u}_1 \cdot \mathbf{u}_1 = 2$, $\mathbf{a}_3 \cdot \mathbf{u}_2 = 1$ and $\mathbf{u}_2 \cdot \mathbf{u}_2 = 6$.
> $$\mathbf{u}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} - \frac{1}{6}\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix} = \begin{bmatrix} -2/3 \\ 2/3 \\ 2/3 \end{bmatrix}$$
> Scale by 3/2: $\mathbf{u}_3 = (-1, 1, 1)$.
>
> Check: $\mathbf{u}_1 \cdot \mathbf{u}_2 = 1 - 1 + 0 = 0$, $\mathbf{u}_1 \cdot \mathbf{u}_3 = -1 + 1 + 0 = 0$ and $\mathbf{u}_2 \cdot \mathbf{u}_3 = -1 - 1 + 2 = 0$.
>
> The orthogonal basis is $\{(1, 1, 0),\ (1, -1, 2),\ (-1, 1, 1)\}$.
>
> Step 4: normalize. The lengths are $\sqrt{2}$, $\sqrt{6}$ and $\sqrt{3}$.
> $$\mathbf{q}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{q}_2 = \frac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix}, \qquad \mathbf{q}_3 = \frac{1}{\sqrt{3}}\begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}$$

```python
import numpy as np

A = np.column_stack([[1, 1, 0], [1, 0, 1], [0, 1, 1]])   # a1, a2, a3 as columns

Q, R = np.linalg.qr(A)         # Q is the Gram–Schmidt result, normalized
```

### Why it preserves the span
The goal of Gram–Schmidt is an orthogonal basis **for the same subspace** $W = \text{span}\{\mathbf{a}_1, \dots, \mathbf{a}_k\}$. We have to prove that the new orthogonal (or orthonormal) basis spans the same subspace.

#### Proof
Each step can be undone:
$$\mathbf{u}_k = \mathbf{a}_k - (\text{a combination of } \mathbf{u}_1, \dots, \mathbf{u}_{k-1}) \iff \mathbf{a}_k = \mathbf{u}_k + (\text{the same combination})$$
So each $\mathbf{u}$ is a combination of the $\mathbf{a}$'s, and each $\mathbf{a}$ is a combination of the $\mathbf{u}$'s. Each span is inside the other, so
$$\text{span}\{\mathbf{u}_1, \dots, \mathbf{u}_j\} = \text{span}\{\mathbf{a}_1, \dots, \mathbf{a}_j\} \quad \text{for every } j$$

## QR factorization
QR factorization is **Gram–Schmidt written as a matrix product**.

### Definition
Let $A$ be an $m \times n$ matrix with linearly independent columns. Then
$$\underbrace{A}_{m \times n} = \underbrace{Q}_{m \times n}\,\underbrace{R}_{n \times n}$$
where
- $Q$ has *orthonormal columns*.
- $R$ is *upper triangular and invertible*, with positive diagonal entries.

For three columns,
$$Q = \begin{bmatrix} | & | & | \\ \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3 \\ | & | & | \end{bmatrix}, \qquad R = \begin{bmatrix} r_{11} & r_{12} & r_{13} \\ 0 & r_{22} & r_{23} \\ 0 & 0 & r_{33} \end{bmatrix}$$

### How to find $Q$
Run Gram-Schmidt on the columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ of $A$, normalize, and put the results in the columns of $Q$:
$$\{\mathbf{a}_1, \dots, \mathbf{a}_n\} \xrightarrow{\text{Gram–Schmidt, normalize}} \{\mathbf{q}_1, \dots, \mathbf{q}_n\}, \qquad Q = \begin{bmatrix} \mathbf{q}_1 & \cdots & \mathbf{q}_n \end{bmatrix}$$
**The columns are orthonormal**, so $Q^TQ = I_n$.

### How to find $R$
Multiply both sides of $A = QR$ on the left by $Q^T$:
$$
\begin{aligned}
A &= QR \\
Q^TA &= Q^TQR \\
&\text{Since } Q^TQ = I, \\
Q^TA &= R
\end{aligned}
$$
So $R = Q^TA$, and each entry is a dot product, $r_{ij} = \mathbf{q}_i \cdot \mathbf{a}_j$. 

#### Why $R$ is upper triangular
Gram–Schmidt [[#Why it preserves the span|keeps the span the same]] at every step:
$$\text{span}\{\mathbf{a}_1\} = \text{span}\{\mathbf{q}_1\}, \qquad \text{span}\{\mathbf{a}_1, \mathbf{a}_2\} = \text{span}\{\mathbf{q}_1, \mathbf{q}_2\}, \qquad \text{span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\} = \text{span}\{\mathbf{q}_1, \mathbf{q}_2, \mathbf{q}_3\}$$
So each $\mathbf{a}_j$ only needs $\mathbf{q}_1, \dots, \mathbf{q}_j$:
$$
\begin{aligned}
\mathbf{a}_1 &= r_{11}\mathbf{q}_1 \\
\mathbf{a}_2 &= r_{12}\mathbf{q}_1 + r_{22}\mathbf{q}_2 \\
\mathbf{a}_3 &= r_{13}\mathbf{q}_1 + r_{23}\mathbf{q}_2 + r_{33}\mathbf{q}_3
\end{aligned}
$$
In matrix form, this is exactly $A = QR$ with zeros below the diagonal:
$$\begin{bmatrix} | & | & | \\ \mathbf{a}_1 & \mathbf{a}_2 & \mathbf{a}_3 \\ | & | & | \end{bmatrix} = \begin{bmatrix} | & | & | \\ \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3 \\ | & | & | \end{bmatrix}\begin{bmatrix} r_{11} & r_{12} & r_{13} \\ 0 & r_{22} & r_{23} \\ 0 & 0 & r_{33} \end{bmatrix}$$

> [!example]- Example 2: find the QR factorization of $A = \begin{bmatrix} 1 & 3 \\ 2 & 3 \\ 2 & 0 \end{bmatrix}$
> The columns are $\mathbf{a}_1 = (1, 2, 2)$ and $\mathbf{a}_2 = (3, 3, 0)$.
>
> Step 1: Gram–Schmidt. $\mathbf{u}_1 = \mathbf{a}_1 = (1, 2, 2)$. Then $\mathbf{a}_2 \cdot \mathbf{u}_1 = 9$ and $\mathbf{u}_1 \cdot \mathbf{u}_1 = 9$.
> $$\mathbf{u}_2 = \begin{bmatrix} 3 \\ 3 \\ 0 \end{bmatrix} - \frac{9}{9}\begin{bmatrix} 1 \\ 2 \\ 2 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \\ -2 \end{bmatrix}$$
>
> Step 2: normalize and build $Q$. Both lengths are 3.
> $$Q = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 2 & -2 \end{bmatrix}$$
>
> Step 3: $R = Q^TA$.
> $$R = \frac{1}{3}\begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & -2 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 2 & 3 \\ 2 & 0 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 9 & 9 \\ 0 & 9 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 0 & 3 \end{bmatrix}$$
> $R$ is upper triangular, and its diagonal $(3, 3)$ is the lengths $\|\mathbf{u}_1\|$ and $\|\mathbf{u}_2\|$.
>
> Check: $QR = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 2 & -2 \end{bmatrix}\begin{bmatrix} 3 & 3 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 2 & 3 \\ 2 & 0 \end{bmatrix} = A$.
>
> Here $Q$ is $3 \times 2$, so $Q^TQ = I_2$ but $QQ^T \ne I_3$. $QQ^T$ is the projection onto $\text{Col}\,A$ instead.

```python
import numpy as np

A = np.array([[1, 3],
              [2, 3],
              [2, 0]])

Q, R = np.linalg.qr(A)       # Q is 3x2, R is 2x2 upper triangular
np.allclose(Q @ R, A)        # True
np.allclose(R, Q.T @ A)      # True
# NumPy may flip signs. 
```

## Least squares
Least squares is **the best approximate solution to $A\mathbf{x} = \mathbf{b}$ when no exact solution exists**. It is the math behind linear regression.

As we know, much of linear algebra starts from solving $A\mathbf{x} = \mathbf{b}$, and a system has three possible outcomes:

| Situation | Solutions |
|---|---|
| Consistent, no free variables | Exactly one |
| Consistent, with free variables | Infinitely many |
| Inconsistent | None |

Before, **an inconsistent system just meant "no solution"**. But real data has measurement error and noise, so the equations almost never fit exactly, and we still need an answer. Least squares gives the best approximate solution.

### Definition
For an $m \times n$ matrix $A$, the *residual* of a guess $\mathbf{x}$ is the gap between what we observe and what the guess predicts:
$$\mathbf{e} = \mathbf{b} - A\mathbf{x}, \qquad \|\mathbf{e}\|^2 = e_1^2 + e_2^2 + \cdots + e_m^2$$
Least squares makes this sum of squared residuals as small as possible:
$$\min_{\mathbf{x} \in \mathbb{R}^n} \|\mathbf{b} - A\mathbf{x}\|^2$$
A minimizer $\hat{\mathbf{x}}$ is called a least squares solution. It satisfies
$$\|\mathbf{b} - A\hat{\mathbf{x}}\| \le \|\mathbf{b} - A\mathbf{x}\| \quad \text{for every } \mathbf{x} \in \mathbb{R}^n$$

### The idea: project $\mathbf{b}$ onto $\text{Col}\,A$
In the last note, **[[linear-algebra-7-orthogonality#Best approximation|best approximation]] said that for any subspace $W$, the projection is the closest point in $W$**:
$$\|\mathbf{x} - \text{proj}_W\mathbf{x}\| < \|\mathbf{x} - \mathbf{w}\| \quad \text{for every other } \mathbf{w} \in W$$
Least squares is this result with $W = \text{Col}\,A$ and $\mathbf{x} = \mathbf{b}$.

Every $A\mathbf{x}$ is a combination of the columns of $A$, so $A\mathbf{x}$ is always in $\text{Col}\,A$.
- If $\mathbf{b} \in \text{Col}\,A$, then some $\mathbf{x}$ gives $A\mathbf{x} = \mathbf{b}$ exactly, and the smallest error is 0.
- If $\mathbf{b} \notin \text{Col}\,A$, then $A\mathbf{x} \ne \mathbf{b}$ for every $\mathbf{x}$. The best we can do is the point of $\text{Col}\,A$ closest to $\mathbf{b}$, which is **the projection**:
$$A\hat{\mathbf{x}} = \text{proj}_{\text{Col}\,A}\,\mathbf{b}$$

### Normal equations and the formula
The projection splits $\mathbf{b}$ into a piece in $\text{Col}\,A$ and a piece in $(\text{Col}\,A)^\perp$:
$$\mathbf{b} = \underbrace{A\hat{\mathbf{x}}}_{\in\, \text{Col}\,A} + \underbrace{(\mathbf{b} - A\hat{\mathbf{x}})}_{\in\, (\text{Col}\,A)^\perp}$$
So the residual $\mathbf{b} - A\hat{\mathbf{x}}$ is in $(\text{Col}\,A)^\perp$, which equals $\text{Nul}\,A^T$ by the four fundamental subspaces.
$$
\begin{aligned}
\mathbf{b} - A\hat{\mathbf{x}} &\in (\text{Col}\,A)^\perp \\
&\text{Since } (\text{Col}\,A)^\perp = \text{Nul}\,A^T \\
\mathbf{b} - A\hat{\mathbf{x}} &\in \text{Nul}\,A^T \\
A^T(\mathbf{b} - A\hat{\mathbf{x}}) &= \mathbf{0} \\
A^T\mathbf{b} - A^TA\hat{\mathbf{x}} &= \mathbf{0} \\
A^TA\hat{\mathbf{x}} &= A^T\mathbf{b}
\end{aligned}
$$
$A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$ are the *normal equations*, and they always hold. Solving them gives *the formula*
$$\hat{\mathbf{x}} = (A^TA)^{-1}A^T\mathbf{b} \quad \text{if } A^TA \text{ is invertible}$$

$A^TA$ is invertible exactly when the columns of $A$ are linearly independent:
$$
\begin{aligned}
&A^TA \text{ is invertible} \\
\iff\ &\text{the columns of } A \text{ are linearly independent} \\
\iff\ &\text{Nul}\,A = \{\mathbf{0}\} \\
\iff\ &\text{rank}\,A = n \\
\iff\ &\text{the least squares solution is unique}
\end{aligned}
$$

#### With QR
If $A = QR$, the normal equations get simpler. Since $Q^TQ = I$,
$$
\begin{aligned}
A^TA\hat{\mathbf{x}} &= A^T\mathbf{b} \\
R^TQ^TQR\,\hat{\mathbf{x}} &= R^TQ^T\mathbf{b} \\
R^TR\,\hat{\mathbf{x}} &= R^TQ^T\mathbf{b} \\
&\text{Since } R^T \text{ is invertible,} \\
R\hat{\mathbf{x}} &= Q^T\mathbf{b}
\end{aligned}
$$

### Connection to regression
Linear regression is least squares with different names:

| Least squares                                                 | Regression                                                         |
| ------------------------------------------------------------- | ------------------------------------------------------------------ |
| $A$                                                           | Design matrix $X$                                                  |
| $\mathbf{b}$                                                  | Observations $\mathbf{y}$                                          |
| $\hat{\mathbf{x}} = (A^TA)^{-1}A^T\mathbf{b}$                 | Coefficients $\hat{\boldsymbol{\beta}} = (X^TX)^{-1}X^T\mathbf{y}$ |
| $A\hat{\mathbf{x}} = \text{proj}_{\text{Col}\,A}\,\mathbf{b}$ | Fitted values $\hat{\mathbf{y}} = X\hat{\boldsymbol{\beta}}$       |
| $\mathbf{b} - A\hat{\mathbf{x}}$                              | Residuals $\mathbf{y} - \hat{\mathbf{y}}$                          |
| Columns of $A$ linearly independent                           | No perfect multicollinearity                                       |

> [!example]- Example 3: fit a line $y = \beta_0 + \beta_1 t$ to the points $(-1, 1)$, $(0, 2)$, $(1, 6)$
> Each point gives one equation $\beta_0 + \beta_1 t_i = y_i$:
> $$X = \begin{bmatrix} 1 & -1 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ 2 \\ 6 \end{bmatrix}$$
> No line passes through all three points, so we solve the normal equations.
> $$X^TX = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}, \qquad X^T\mathbf{y} = \begin{bmatrix} 9 \\ 5 \end{bmatrix}$$
> $X^TX$ is diagonal because the two columns are orthogonal (the $t$ values add to 0). So each coefficient is one division:
> $$\hat{\beta}_0 = \frac{9}{3} = 3$$
> $$\hat{\beta}_1 = \frac{5}{2}$$
> The best line is $y = 3 + \frac{5}{2}t$.
>
> Fitted values and residuals:
> $$\hat{\mathbf{y}} = X\hat{\boldsymbol{\beta}} = \begin{bmatrix} 1/2 \\ 3 \\ 11/2 \end{bmatrix}, \qquad \mathbf{y} - \hat{\mathbf{y}} = \begin{bmatrix} 1/2 \\ -1 \\ 1/2 \end{bmatrix}$$
> Check: the residuals add to 0 (orthogonal to the column of 1s), and $(1/2)(-1) + (-1)(0) + (1/2)(1) = 0$ (orthogonal to the $t$ column). The smallest sum of squared residuals is $\frac{1}{4} + 1 + \frac{1}{4} = \frac{3}{2}$.

```python
import numpy as np
import statsmodels.api as sm

t = np.array([-1, 0, 1])
y = np.array([1, 2, 6])
X = sm.add_constant(t)                            # design matrix: column of 1s, then t

beta, *_ = np.linalg.lstsq(X, y, rcond=None)      # (3, 2.5), least squares directly
y - X @ beta                                      # residuals (0.5, -1, 0.5)

model = sm.OLS(y, X).fit()                        # the same fit as a regression
model.params                                      # (3, 2.5)
model.resid                                       # (0.5, -1, 0.5)
```

---
We started from any basis and made it orthogonal with Gram–Schmidt, recorded the steps as $A = QR$, and used projection to answer $A\mathbf{x} = \mathbf{b}$ when it has no exact solution. 

So far, orthogonal bases have described subspaces. Next, we'll **use them to describe matrices**: the spectral theorem says every symmetric matrix can be diagonalized by an orthogonal matrix, and the SVD extends this to every matrix.
