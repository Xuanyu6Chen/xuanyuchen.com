---
title: 'Linear Algebra (9): Spectral Theorem and SVD'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 9
draft: false
---

In this note, let's use orthogonal bases to describe matrices themselves. 

We'll cover symmetric matrices, the spectral theorem and the singular value decomposition (SVD).

---
## Symmetric matrices
In the [[linear-algebra-4-eigenvalues-and-diagonalization|eigenvalues note]], we diagonalized a matrix as $A = PDP^{-1}$. That needs enough independent eigenvectors, and even then $P$ is usually not orthogonal. Symmetric matrices are special: **they can always be diagonalized, and with an orthogonal matrix**.

### Definition
A square matrix $A$ is symmetric if $A^T = A$, so the entries mirror across the diagonal:
$$A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$$

They show up everywhere: $A^TA$ is always symmetric, and so is every covariance matrix.

### Fundamental equation
For any matrix $A$,
$$(A\mathbf{x}) \cdot \mathbf{y} = \mathbf{x} \cdot (A^T\mathbf{y})$$
This follows from $\mathbf{x} \cdot \mathbf{y} = \mathbf{x}^T\mathbf{y}$:
$$
\begin{aligned}
(A\mathbf{x}) \cdot \mathbf{y} &= (A\mathbf{x})^T\mathbf{y} \\
&= (\mathbf{x}^TA^T)\mathbf{y} \\
&= \mathbf{x}^T(A^T\mathbf{y}) \\
&= \mathbf{x} \cdot (A^T\mathbf{y})
\end{aligned}
$$
If $A$ is symmetric, then $A^T = A$, so **$A$ can move from one side of the dot product to the other**:
$$(A\mathbf{x}) \cdot \mathbf{y} = \mathbf{x} \cdot (A\mathbf{y})$$ 
### Eigenvectors of different eigenvalues are orthogonal
Let $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ and $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ with $\lambda_1 \ne \lambda_2$. 

$$
\begin{aligned}
(\lambda_1\mathbf{v}_1) \cdot \mathbf{v}_2 &= (A\mathbf{v}_1) \cdot \mathbf{v}_2 \\
&\text{Since } A \text{ is symmetric, by the fundamental equation,} \\
(\lambda_1\mathbf{v}_1) \cdot \mathbf{v}_2 &= \mathbf{v}_1 \cdot (A\mathbf{v}_2) \\
(\lambda_1\mathbf{v}_1) \cdot \mathbf{v}_2 &= \mathbf{v}_1 \cdot (\lambda_2\mathbf{v}_2) \\
&\text{Pull the constants out of both sides,} \\
\lambda_1(\mathbf{v}_1 \cdot \mathbf{v}_2) &= \lambda_2(\mathbf{v}_1 \cdot \mathbf{v}_2) \\
(\lambda_1 - \lambda_2)(\mathbf{v}_1 \cdot \mathbf{v}_2) &= 0
\end{aligned}
$$
Since $\lambda_1 \ne \lambda_2$, we get $\mathbf{v}_1 \cdot \mathbf{v}_2 = 0$.

### Eigenvalues are real
Let $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \ne \mathbf{0}$, where $\lambda$ and $\mathbf{v}$ may be complex.

$$
\begin{aligned}
\lambda(\mathbf{v} \cdot \mathbf{v}) &= (\lambda\mathbf{v}) \cdot \mathbf{v} \\
\lambda(\mathbf{v} \cdot \mathbf{v}) &= (A\mathbf{v}) \cdot \mathbf{v} \\
&\text{Since } A \text{ is symmetric, by the fundamental equation,} \\
\lambda(\mathbf{v} \cdot \mathbf{v}) &= \mathbf{v} \cdot (A\mathbf{v}) \\
\lambda(\mathbf{v} \cdot \mathbf{v}) &= \mathbf{v} \cdot (\lambda\mathbf{v}) \\
\lambda(\mathbf{v} \cdot \mathbf{v}) &= \bar{\lambda}(\mathbf{v} \cdot \mathbf{v})
\end{aligned}
$$
Since $\mathbf{v} \ne \mathbf{0}$, $\mathbf{v} \cdot \mathbf{v} = |v_1|^2 + |v_2|^2 + \cdots + |v_n|^2 > 0$. Divide both sides by it: $\lambda = \bar{\lambda}$, so $\lambda$ is real.

## Spectral theorem
$A$ is orthogonally diagonalizable if
$$A = QDQ^T$$
with $D$ diagonal and $Q$ an orthogonal matrix. Since $Q^{-1} = Q^T$, this is the usual $A = PDP^{-1}$ with $P = Q$, and no inverse to compute. The columns of *$Q$ are orthonormal eigenvectors*, and *$D$ holds the eigenvalues*.

### The theorem
An $n \times n$ **matrix $A$ is orthogonally diagonalizable if and only if $A$ is symmetric**. 

Consequences:
- **All eigenvalues are real**
- **Eigenspaces of different eigenvalues are orthogonal**
- **There is an orthonormal eigenbasis** (the columns of $Q$)

#### Proof (⟸)
If $A = QDQ^T$, then
$$
\begin{aligned}
A^T &= (QDQ^T)^T \\
A^T &= (Q^T)^TD^TQ^T \\
&\text{Since } D \text{ is diagonal, } D^T = D, \\
A^T &= QDQ^T = A
\end{aligned}
$$
So $A$ is symmetric. The other direction (⟹, every symmetric matrix is orthogonally diagonalizable) is the hard part, and we use it without proof.

### How to orthogonally diagonalize
1. Find the eigenvalues from $\det(A - \lambda I) = 0$.
2. Find a basis of each eigenspace.
3. If an eigenspace has more than one vector, make them orthogonal with [[linear-algebra-8-gram-schmidt-qr-factorization-and-least-squares#Gram-Schmidt|Gram–Schmidt]]. Eigenvectors from different eigenvalues are already orthogonal.
4. *Normalize* every eigenvector.
5. Put the eigenvectors in the columns of $Q$ and the matching eigenvalues on the diagonal of $D$.

> [!example]- Example 1: orthogonally diagonalize $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$
> Eigenvalues: $\det(A - \lambda I) = (2 - \lambda)^2 - 1 = (\lambda - 3)(\lambda - 1)$, so $\lambda = 3, 1$.
>
> Eigenvectors: $\lambda = 3$ gives $(1, 1)$, and $\lambda = 1$ gives $(1, -1)$. They are already orthogonal: $1 - 1 = 0$.
>
> Normalize and build $Q$ and $D$:
> $$Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad D = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$$
> Check: $QDQ^T = A$.

> [!example]- Example 2: orthogonally diagonalize $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{bmatrix}$
> Eigenvalues: $\det(A - \lambda I) = -(\lambda - 4)(\lambda - 1)^2$, so $\lambda = 4$ once and $\lambda = 1$ twice.
>
> Eigenvectors:
> - $\lambda = 4$: $(1, 1, 1)$.
> - $\lambda = 1$: the eigenspace is $x_1 + x_2 + x_3 = 0$, with basis $(-1, 1, 0)$ and $(-1, 0, 1)$. These two are not orthogonal: their dot product is 1.
>
> Gram–Schmidt inside the $\lambda = 1$ eigenspace:
> $$\begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} -1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -1/2 \\ -1/2 \\ 1 \end{bmatrix}$$
> Scale by 2: $(-1, -1, 2)$.
>
> Now $(1, 1, 1)$, $(-1, 1, 0)$ and $(-1, -1, 2)$ are orthogonal. Normalize and build $Q$ and $D$:
> $$Q = \begin{bmatrix} 1/\sqrt{3} & -1/\sqrt{2} & -1/\sqrt{6} \\ 1/\sqrt{3} & 1/\sqrt{2} & -1/\sqrt{6} \\ 1/\sqrt{3} & 0 & 2/\sqrt{6} \end{bmatrix}, \qquad D = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
> Check: $Q^TQ = I$ and $QDQ^T = A$.

```python
import numpy as np

A = np.array([[2, 1],
              [1, 2]])                

vals, Q = np.linalg.eigh(A)            # eigenvalues and orthonormal eigenvectors of a symmetric A
D = np.diag(vals)                      # eigenvalues on the diagonal of D
```

## Singular value decomposition (SVD)
The spectral theorem only works for symmetric matrices. However, in real world, **most matrices we meet are not**: a data table with 1,000 rows of observations and 5 columns of variables, or a photo stored as a grid of pixels. 

**SVD gives every matrix, of any shape, a factorization like $A = QDQ^T$.**

### From the spectral theorem to SVD
Let $A$ be $m \times n$. The trick is to look at $A^TA$, which is $n \times n$ and symmetric:
$$(A^TA)^T = A^T(A^T)^T = A^TA$$
So by the spectral theorem, $A^TA$ has orthonormal eigenvectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ with real eigenvalues $\lambda_1, \dots, \lambda_n$.

These eigenvalues are never negative. Using the fundamental equation:
$$
\begin{aligned}
\|A\mathbf{v}_i\|^2 &= (A\mathbf{v}_i) \cdot (A\mathbf{v}_i) \\
&\text{By the fundamental equation,} \\
\|A\mathbf{v}_i\|^2 &= \mathbf{v}_i \cdot (A^TA\mathbf{v}_i) \\
\|A\mathbf{v}_i\|^2 &= \mathbf{v}_i \cdot (\lambda_i\mathbf{v}_i) \\
&\text{Since } \mathbf{v}_i \text{ is a unit vector,} \\
\|A\mathbf{v}_i\|^2 &= \lambda_i
\end{aligned}
$$
So $\lambda_i = \|A\mathbf{v}_i\|^2 \ge 0$.

The singular values are the square roots, sorted from largest to smallest:
$$\sigma_i = \sqrt{\lambda_i} = \|A\mathbf{v}_i\|, \qquad \sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_n \ge 0$$
So $\sigma_i$ is how much $A$ stretches $\mathbf{v}_i$.

For each $\sigma_i > 0$, let
$$\mathbf{u}_i = \frac{A\mathbf{v}_i}{\sigma_i}$$
Each $\mathbf{u}_i$ has length 1, since $\|A\mathbf{v}_i\| = \sigma_i$. They are also orthogonal: for $i \ne j$, the fundamental equation gives $(A\mathbf{v}_i) \cdot (A\mathbf{v}_j) = \mathbf{v}_i \cdot (A^TA\mathbf{v}_j) = \lambda_j(\mathbf{v}_i \cdot \mathbf{v}_j) = 0$.

So $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$: **$A$ sends the orthonormal $\mathbf{v}$'s to orthonormal $\mathbf{u}$'s, stretched by the $\sigma$'s.**

### The SVD
Every $m \times n$ matrix $A$ can be written as
$$\underbrace{A}_{m \times n} = \underbrace{U}_{m \times m}\ \underbrace{\Sigma}_{m \times n}\ \underbrace{V^T}_{n \times n}$$
- $V$: the columns are $\mathbf{v}_1, \dots, \mathbf{v}_n$, the orthonormal eigenvectors of $A^TA$.
- $\Sigma$: the singular values $\sigma_1, \sigma_2, \dots$ on the diagonal, zeros everywhere else.
- $U$: the columns are $\mathbf{u}_1, \mathbf{u}_2, \dots$ If there are fewer than $m$ of them, add more orthonormal vectors until $U$ is $m \times m$.

Why it works: $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ for every column says $AV = U\Sigma$. Since $V^{-1} = V^T$, this gives $A = U\Sigma V^T$.

> [!example]- Example 3: find the SVD of $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \\ 1 & 0 \end{bmatrix}$
> First, $A^TA = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, the matrix from Example 1. So $\lambda = 3, 1$ with
> $$\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$$
> Singular values: $\sigma_1 = \sqrt{3}$, $\sigma_2 = 1$.
>
> The $\mathbf{u}$'s:
> $$\mathbf{u}_1 = \frac{A\mathbf{v}_1}{\sigma_1} = \frac{1}{\sqrt{3}} \cdot \frac{1}{\sqrt{2}}\begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix} = \frac{1}{\sqrt{6}}\begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{A\mathbf{v}_2}{\sigma_2} = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ -1 \\ 1 \end{bmatrix}$$
> $U$ is $3 \times 3$, so it needs one more unit vector orthogonal to both: $\mathbf{u}_3 = \frac{1}{\sqrt{3}}(-1, 1, 1)$.
>
> $$U = \begin{bmatrix} 2/\sqrt{6} & 0 & -1/\sqrt{3} \\ 1/\sqrt{6} & -1/\sqrt{2} & 1/\sqrt{3} \\ 1/\sqrt{6} & 1/\sqrt{2} & 1/\sqrt{3} \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad V = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$$
> Check: $U\Sigma V^T = A$.

```python
import numpy as np

A = np.array([[1, 1],
              [0, 1],
              [1, 0]])                    

U, s, Vt = np.linalg.svd(A)                # A = U Σ V^T. It returns V^T, not V
```

### Applications
| Where               | How SVD is used                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| Image compression   | Keep only the largest $\sigma$'s (below)                                                                  |
| Least squares       | `np.linalg.lstsq` solves least squares with SVD, which also works when the columns are dependent          |

#### Image compression
SVD is common in compression because it **keeps the important part of a matrix and drops the rest**.

A grayscale photo is a matrix, *where each entry is the brightness of one pixel*. The SVD splits this matrix into layers, one for each singular value. Since the $\sigma$'s are sorted from largest to smallest, **the first few layers hold most of the picture**, and the later ones only add fine detail. So we keep the first $k$ layers and throw the rest away.

![Figure: a 427 × 640 photo kept with k = 5, 20 and 50 layers (photo: danielbuechele, CC BY 2.0).](/images/linear-algebra/la-svd-image-compression.png)
*Figure: a 427 × 640 photo kept with k = 5, 20 and 50 layers (photo: danielbuechele, CC BY 2.0).*

In the figure, the photo with $k = 50$ already looks close to the original, and it stores only 20% of the numbers.

---
This is the end of the linear algebra series. 

Looking back, we started with solving $A\mathbf{x} = \mathbf{b}$, then studied linear maps, determinants, eigenvalues and complex numbers. The inner product brought in geometry, and orthogonality turned out to be the tool behind everything after it: projection, Gram–Schmidt, least squares, the spectral theorem and finally the SVD, which writes every matrix as $A = U\Sigma V^T$.
