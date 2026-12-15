---
title: 'Linear Algebra (4): Eigenvalues and Diagonalization'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 4
draft: false
---

When we multiply a vector by a matrix $A$, it usually changes direction. But some special vectors keep their direction: $A$ only stretches them. These are the eigenvectors, and the stretch factor is the eigenvalue. Diagonalization makes $A$ much easier to work with using eigenvalues and eigenvectors.

We'll cover eigenvalues and eigenvectors first, then diagonalization.

---
## Eigenvalues and eigenvectors
### Definition
Let $A$ be an $n \times n$ matrix. A nonzero vector $\mathbf{v}$ is an **eigenvector** of $A$ if
$$A\mathbf{v} = \lambda\mathbf{v}$$
for some number $\lambda$, called the **eigenvalue**. 
 
All the eigenvectors for one $\lambda$, together with $\mathbf{0}$, form the **eigenspace** of $\lambda$:
$$\text{Nul}\,(A - \lambda I)$$

### Characteristic equation
$$
\begin{aligned}
A\mathbf{v} &= \lambda\mathbf{v} \\
A\mathbf{v} - \lambda\mathbf{v} &= \mathbf{0} \\
(A - \lambda I)\mathbf{v} &= \mathbf{0}
\end{aligned}
$$

We need a nonzero solution $\mathbf{v}$, so $A - \lambda I$ must not be invertible. By the [[linear-algebra-3-determinants|determinant]], this means
$$\det(A - \lambda I) = 0$$

This is the **characteristic equation**. For an $n \times n$ matrix, it is a polynomial of degree $n$ in $\lambda$.

### How to find
1. Write out the characteristic equation $\det(A - \lambda I) = 0$ and solve it. **Its roots are the eigenvalues**.
2. For each $\lambda$, plug it back into $(A - \lambda I)\mathbf{v} = \mathbf{0}$, row reduce $A - \lambda I$ and solve. Write the solution in terms of the free variables, and each free variable gives one eigenvector.
3. The eigenspace of $\lambda$ is the **span of those eigenvectors**, and they form its basis. The number of free variables is its dimension.

> [!example]- Example 1: find the eigenvalues, eigenvectors and eigenspaces of $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$
> Eigenvalues:
> $$
> \begin{aligned}
> \det(A - \lambda I) &= (4 - \lambda)(3 - \lambda) - 2 \\
> &= \lambda^2 - 7\lambda + 10 \\
> &= (\lambda - 5)(\lambda - 2)
> \end{aligned}
> $$
> So $\lambda = 5$ and $\lambda = 2$.
>
> Eigenvectors:
> - $\lambda = 5$: $A - 5I = \begin{bmatrix} -1 & 1 \\ 2 & -2 \end{bmatrix}$, so $-v_1 + v_2 = 0$ and $\mathbf{v} = (1, 1)$. Eigenspace: $\text{span}\{(1, 1)\}$.
> - $\lambda = 2$: $A - 2I = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix}$, so $2v_1 + v_2 = 0$ and $\mathbf{v} = (1, -2)$. Eigenspace: $\text{span}\{(1, -2)\}$.
>
> Check: $A(1, 1) = (5, 5) = 5(1, 1)$.

### Multiplicity
Multiplicity counts how many times an eigenvalue shows up, and there are two ways to count:
- **Algebraic multiplicity**: count in the polynomial. It is how many times $\lambda$ is a root of $\det(A - \lambda I) = 0$.

- **Geometric multiplicity**: count the eigenvectors. It is how many independent eigenvectors $\lambda$ has.

**The two counts can differ**. Both matrices below have $\det(A - \lambda I) = (\lambda - 3)^2$:

| $A$ | Algebraic | $A - 3I$ | Eigenvectors | Geometric |
| --- | --- | --- | --- | --- |
| $\begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$ | 2 | $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, 2 free variables | $(1, 0)$ and $(0, 1)$ | 2 |
| $\begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$ | 2 | $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, 1 free variable | only $(1, 0)$ | 1 |

The rule is
$$1 \le \text{geometric} \le \text{algebraic}$$

**Why it matters**: diagonalization needs $n$ independent eigenvectors. When geometric = algebraic for every $\lambda$, there are enough. When geometric < algebraic for some $\lambda$, there are too few, and $A$ cannot be diagonalized. 

> [!example]- Example 2: $A = \begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$
> $\det(A - \lambda I) = (3 - \lambda)^2$, so $\lambda = 3$ with algebraic multiplicity 2.
>
> Eigenvectors: $A - 3I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, so $v_2 = 0$ and the eigenspace is $\text{span}\{(1, 0)\}$. The geometric multiplicity is only 1.
>
> So $A$ has just one independent eigenvector, not two.

### Useful facts
#### Trace and determinant
The eigenvalues **add up to the trace** (the sum of the diagonal) and **multiply to the determinant**:
$$\lambda_1 + \lambda_2 + \cdots + \lambda_n = \text{tr}\,A$$

$$\lambda_1\lambda_2 \cdots \lambda_n = \det A$$

#### Zero eigenvalue
**$A$ is invertible exactly when 0 is not an eigenvalue**:
$$
\begin{aligned}
&0 \text{ is an eigenvalue of } A \\
\iff\ &A\mathbf{v} = \mathbf{0} \text{ has a nonzero solution} \\
\iff\ &\text{Nul}\,A \ne \{\mathbf{0}\} \\
\iff\ &A \text{ is not invertible}
\end{aligned}
$$

#### Different eigenvalues give independent eigenvectors
Let $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ and $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ with $\lambda_1 \ne \lambda_2$, and suppose $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$.
$$
\begin{aligned}
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 &= \mathbf{0} \\
&\text{Multiply by } A, \\
c_1\lambda_1\mathbf{v}_1 + c_2\lambda_2\mathbf{v}_2 &= \mathbf{0} \\
&\text{Subtract } \lambda_2 \text{ times the first line,} \\
c_1(\lambda_1 - \lambda_2)\mathbf{v}_1 &= \mathbf{0}
\end{aligned}
$$
Since $\lambda_1 \ne \lambda_2$ and $\mathbf{v}_1 \ne \mathbf{0}$, $c_1 = 0$. Then $c_2\mathbf{v}_2 = \mathbf{0}$ gives $c_2 = 0$. **So $\mathbf{v}_1, \mathbf{v}_2$ are independent**.

## Diagonalization

### Definition
An $n \times n$ matrix $A$ is **diagonalizable** if there is an invertible $P$ and a diagonal $D$ with
$$A = PDP^{-1}$$
where the *columns of $P$ are eigenvectors* and *$D$ holds the matching eigenvalues*, in the same order:
$$P = \begin{bmatrix} | & | & & | \\ \mathbf{v}_1 & \mathbf{v}_2 & \cdots & \mathbf{v}_n \\ | & | & & | \end{bmatrix}, \qquad D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix}$$

### Why $A = PDP^{-1}$ works
Take a $3 \times 3$ matrix $A$ with three independent eigenvectors, $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$, $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ and $A\mathbf{v}_3 = \lambda_3\mathbf{v}_3$. Put them in the columns of $P$ and compute $AP$:
$$
\begin{aligned}
AP &= A\begin{bmatrix} | & | & | \\ \mathbf{v}_1 & \mathbf{v}_2 & \mathbf{v}_3 \\ | & | & | \end{bmatrix} \\
AP &= \begin{bmatrix} | & | & | \\ A\mathbf{v}_1 & A\mathbf{v}_2 & A\mathbf{v}_3 \\ | & | & | \end{bmatrix} \\
&\text{Since each } \mathbf{v}_i \text{ is an eigenvector,} \\
AP &= \begin{bmatrix} | & | & | \\ \lambda_1\mathbf{v}_1 & \lambda_2\mathbf{v}_2 & \lambda_3\mathbf{v}_3 \\ | & | & | \end{bmatrix} \\
&\text{Since multiplying by a diagonal matrix on the right scales each column,} \\
AP &= \begin{bmatrix} | & | & | \\ \mathbf{v}_1 & \mathbf{v}_2 & \mathbf{v}_3 \\ | & | & | \end{bmatrix}\begin{bmatrix} \lambda_1 & 0 & 0 \\ 0 & \lambda_2 & 0 \\ 0 & 0 & \lambda_3 \end{bmatrix} = PD \\
&\text{Since the columns of } P \text{ are independent, } P \text{ is invertible,} \\
A &= PDP^{-1}
\end{aligned}
$$
 
### Diagonalizability condition
$$A \text{ is diagonalizable} \iff \text{geometric} = \text{algebraic multiplicity for every eigenvalue}$$

Equivalently, the eigenspaces together supply $n$ independent eigenvectors:
$$\dim E_{\lambda_1} + \dim E_{\lambda_2} + \cdots + \dim E_{\lambda_r} = n$$
where $\lambda_1, \dots, \lambda_r$ are the different eigenvalues and $E_{\lambda}$ is the eigenspace of $\lambda$.

### How to diagonalize
First, decide whether $A$ is diagonalizable:

![Figure: how to check whether $A$ is diagonalizable.](/images/linear-algebra/la-diagonalizable-flowchart.png)
*Figure: how to check whether $A$ is diagonalizable.*

If it is:
1. Find a basis of each eigenspace. Together they give $n$ eigenvectors.
2. Put the *eigenvectors in the columns of $P$* and the matching *eigenvalues on the diagonal of $D$*, in the same order.
3. Check $AP = PD$. This avoids computing $P^{-1}$.

> [!example]- Example 3: diagonalize $A = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{bmatrix}$
> Characteristic polynomial: column 2 has only one nonzero entry, so expand along it:
> $$
> \begin{aligned}
> \det(A - \lambda I) &= (3 - \lambda)\big[(4 - \lambda)^2 - 1\big] \\
> &= (3 - \lambda)(\lambda - 3)(\lambda - 5) \\
> &= -(\lambda - 5)(\lambda - 3)^2
> \end{aligned}
> $$
> Follow the flowchart:
> - It splits completely: $\lambda = 5$ once and $\lambda = 3$ twice.
> - The eigenvalues are not all different, so check the geometric multiplicity of $\lambda = 3$.
>
> $\lambda = 3$:
> $$A - 3I = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 0 & 2 \\ 1 & 0 & 1 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$
> So $x_1 + x_3 = 0$, with $x_2$ and $x_3$ free. Eigenspace: $\text{span}\{(0, 1, 0), (-1, 0, 1)\}$. The geometric multiplicity is 2 = algebraic, so $A$ is diagonalizable.
>
> $\lambda = 5$:
> $$A - 5I = \begin{bmatrix} -1 & 0 & 1 \\ 2 & -2 & 2 \\ 1 & 0 & -1 \end{bmatrix}$$
> So $x_3 = x_1$ and $x_2 = 2x_1$. Eigenspace: $\text{span}\{(1, 2, 1)\}$.
>
> Build $P$ and $D$ in the same order:
> $$P = \begin{bmatrix} 0 & -1 & 1 \\ 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{bmatrix}$$
> Check:
> $$AP = \begin{bmatrix} 0 & -3 & 5 \\ 3 & 0 & 10 \\ 0 & 3 & 5 \end{bmatrix} = PD$$
> For powers we also need $P^{-1} = \begin{bmatrix} -1 & 1 & -1 \\ -1/2 & 0 & 1/2 \\ 1/2 & 0 & 1/2 \end{bmatrix}$.

```python
import numpy as np

A = np.array([[4, 0, 1],
              [2, 3, 2],
              [1, 0, 4]])                  

vals, P = np.linalg.eig(A)                 # eigenvalues, and eigenvectors as the columns of P
np.linalg.matrix_rank(P)            
D = np.diag(vals)
```

### Why it's useful
**Powers become easy**:
$$
\begin{aligned}
A^2 &= PDP^{-1}PDP^{-1} \\
A^2 &= PD^2P^{-1} \\
A^k &= PD^kP^{-1}
\end{aligned}
$$
and $D^k$ just raises each diagonal entry to the $k$-th power. 

### Nilpotent matrices
$N$ is *nilpotent* if $N^k = 0$ for some $k$. For example,
$$N = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad N^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

#### The only eigenvalue is 0
Let $N\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \ne \mathbf{0}$.
$$
\begin{aligned}
N\mathbf{v} &= \lambda\mathbf{v} \\
&\text{Multiply by } N \text{ again,} \\
N^2\mathbf{v} &= \lambda N\mathbf{v} = \lambda^2\mathbf{v} \\
&\text{Keep going up to } k, \\
N^k\mathbf{v} &= \lambda^k\mathbf{v} \\
&\text{Since } N^k = 0, \\
\mathbf{0} &= \lambda^k\mathbf{v}
\end{aligned}
$$
Since $\mathbf{v} \ne \mathbf{0}$, $\lambda^k = 0$, so $\lambda = 0$.

#### A nonzero nilpotent matrix is not diagonalizable
If $N = PDP^{-1}$, then $D$ holds the eigenvalues of $N$, which are all 0. So $D = 0$ and $N = P\,0\,P^{-1} = 0$. A nonzero $N$ can never be written this way.

---
Eigenvalues show the directions a matrix only stretches, and diagonalization turns $A$ into a simple diagonal $D$ in that basis. But some real matrices, like a rotation, have no real eigenvalues at all.

Next, we'll bring in complex numbers to find them.
