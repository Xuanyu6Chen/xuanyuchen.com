---
title: 'Linear Algebra (5): Complex Numbers and Complex Eigenvalues'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 5
draft: false
---

Some real matrices have no real eigenvalues. To find its eigenvalues, we need complex numbers.

We'll cover complex numbers, the complex space $\mathbb{C}^n$, and complex eigenvalues and eigenvectors.

---
## Complex numbers

### Definition
The *imaginary unit* $i$ is defined by
$$i^2 = -1$$

A *complex number* has the form
$$z = a + bi$$
where $a, b \in \mathbb{R}$:
- $a = \text{Re}(z)$ is the *real part*.
- $b = \text{Im}(z)$ is the *imaginary part*.

The set of all complex numbers is
$$\mathbb{C} = \{a + bi : a, b \in \mathbb{R}\}$$
Every real number is also complex, since $a = a + 0i$. So
$$\mathbb{R} \subseteq \mathbb{C}$$

**Powers of $i$**: The powers of $i$ repeat every 4 steps:

| Power | $i^0$ | $i^1$ | $i^2$ | $i^3$ | $i^4$ |
| ----- | ----- | ----- | ----- | ----- | ----- |
| Value | $1$   | $i$   | $-1$  | $-i$  | $1$   |

 eg, $i^{2026} = i^{4(506) + 2} = i^2 = -1$.

### Arithmetic
#### Addition and multiplication
**Addition**: 
$$(a + bi) + (c + di) = (a + c) + (b + d)i$$

**Multiplication**: use $i^2 = -1$.
$$
\begin{aligned}
(a + bi)(c + di) &= ac + adi + bci + bdi^2 \\
&\text{Since } i^2 = -1, \\
(a + bi)(c + di) &= (ac - bd) + (ad + bc)i
\end{aligned}
$$

#### Complex conjugate
The *conjugate* of $z = a + bi$ **flips the sign of the imaginary part**:
$$\bar{z} = a - bi$$
For example, $\overline{2 - 5i} = 2 + 5i$. 

A number times its conjugate is always real and never negative.
$$
\begin{aligned}
z\bar{z} &= (a + bi)(a - bi) \\
&= a^2 - b^2i^2 \\
&\text{Since } i^2 = -1, \\
z\bar{z} &= a^2 + b^2
\end{aligned}
$$

This is the squared distance from $z$ to 0. That distance is the *modulus*, $|z| = \sqrt{a^2 + b^2}$, so
$$z\bar{z} = |z|^2$$

#### Division
To divide, **multiply the top and bottom by the conjugate of the bottom**. The bottom becomes $w\bar{w} = |w|^2$, a real number:
$$\frac{z}{w} = \frac{z\bar{w}}{w\bar{w}} = \frac{z\bar{w}}{|w|^2}$$

For example,
$$
\begin{aligned}
\frac{4 - 2i}{1 + i} &= \frac{(4 - 2i)(1 - i)}{(1 + i)(1 - i)} \\
&= \frac{4 - 4i - 2i + 2i^2}{1 - i^2} \\
&\text{Since } i^2 = -1, \\
\frac{4 - 2i}{1 + i} &= \frac{2 - 6i}{2} = 1 - 3i
\end{aligned}
$$

A useful shortcut is
$$\frac{1}{i} = -i$$
because $i(-i) = -i^2 = 1$.

### Polar form
Instead of $a$ and $b$, we can describe $z$ by its **length** $r$ and its **angle** $\theta$ from the positive real axis:
- $r = |z| = \sqrt{a^2 + b^2}$
- $\theta$ is the angle

$$z = a + bi = r(\cos\theta + i\sin\theta) = re^{i\theta}$$
*Euler's formula* gives a short name for the bracket:
$$e^{i\theta} = \cos\theta + i\sin\theta$$

Polar form makes multiplication easy, because exponents add:
$$r_1e^{i\theta_1} \cdot r_2e^{i\theta_2} = r_1r_2\,e^{i(\theta_1 + \theta_2)}$$

**Multiplying by $z$ scales by $r$ and rotates by $\theta$**. 

![Figure: left, $z = 1 + \sqrt{3}\,i$ and $w = \sqrt{3} + i$ in polar form. Right, their product $zw$.](/images/linear-algebra/la-complex-plane.png)
*Figure: left, $z = 1 + \sqrt{3}\,i$ and $w = \sqrt{3} + i$ in polar form. Right, their product $zw$.*

From the figure, $z = 2e^{i\pi/3}$ and $w = 2e^{i\pi/6}$, so $zw = 4e^{i\pi/2} = 4i$: the lengths multiply to $2 \cdot 2 = 4$ and the angles add to $60° + 30° = 90°$.

### Fundamental theorem of algebra
**Every polynomial of degree $n \ge 1$ has exactly $n$ roots in $\mathbb{C}$**, counted with multiplicity. So it factors completely:
$$p(x) = a_n(x - \lambda_1)(x - \lambda_2)\cdots(x - \lambda_n)$$
"In $\mathbb{C}$" does not mean "not real". Since $\mathbb{R} \subseteq \mathbb{C}$, some or all roots can be real. 

For matrices, this means **every $n \times n$ matrix has exactly $n$ eigenvalues in $\mathbb{C}$**, so the characteristic polynomial always splits over $\mathbb{C}$.

## The complex space $\mathbb{C}^n$
### From $\mathbb{R}^n$ to $\mathbb{C}^n$
So far we worked in
$$\mathbb{R}^n = \left\{ \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} : x_1, \dots, x_n \in \mathbb{R} \right\}$$
Now we allow complex entries to form a complex space:
$$\mathbb{C}^n = \left\{ \begin{bmatrix} z_1 \\ \vdots \\ z_n \end{bmatrix} : z_1, \dots, z_n \in \mathbb{C} \right\}$$
For example,
$$\mathbf{v} = \begin{bmatrix} 3 - i \\ 2i \\ 1 + 4i \end{bmatrix} \in \mathbb{C}^3$$

### Same rules as $\mathbb{R}^n$
Vectors in $\mathbb{C}^n$ follow the same rules as in $\mathbb{R}^n$. 

**Adding** works entry by entry:
$$\begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix} + \begin{bmatrix} 3 \\ i \end{bmatrix} = \begin{bmatrix} 4 + i \\ 2 \end{bmatrix}$$
**Scaling** works entry by entry, and now the scalar can be complex:
$$i\mathbf{v} = \begin{bmatrix} i + i^2 \\ 2i - i^2 \end{bmatrix} = \begin{bmatrix} -1 + i \\ 1 + 2i \end{bmatrix}$$
**Matrix times vector** works row by column:
$$\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 + i \\ 2 - i \end{bmatrix} = \begin{bmatrix} (1 + i) + 2(2 - i) \\ 2 - i \end{bmatrix} = \begin{bmatrix} 5 - i \\ 2 - i \end{bmatrix}$$
**Conjugating** works entry by entry: $\bar{\mathbf{v}} = (1 - i, 2 + i)$.

All the real vector space concepts still apply.
- Span
- Linear independence
- Basis
- Dimension
- Null space
- Column space
- Rank-Nullity Theorem

### Dimension depends on the scalars
The dimension of $\mathbb{C}$ depends on **which scalars we allow**.

#### As a vector space over $\mathbb{R}$
Every complex number can be written as
$$a + bi = a(1) + b(i), \qquad a, b \in \mathbb{R}$$
We need both $1$ and $i$, so a basis is $\{1, i\}$ and
$$\dim_{\mathbb{R}}(\mathbb{C}) = 2$$

#### As a vector space over $\mathbb{C}$
Every complex number can be written as
$$z = z(1), \qquad z \in \mathbb{C}$$
The scalar $z$ carries the $i$ itself, so a basis is just $\{1\}$ and
$$\dim_{\mathbb{C}}(\mathbb{C}) = 1$$

![Figure: $z = 3 + 2i$ built from the basis $\{1, i\}$ with real scalars (left), and from the basis $\{1\}$ with the complex scalar $z$ (right).](/images/linear-algebra/la-dimension-of-c.png)
*Figure: $z = 3 + 2i$ built from the basis $\{1, i\}$ with real scalars (left), and from the basis $\{1\}$ with the complex scalar $z$ (right).*

Over $\mathbb{C}$ the basis is $\mathbf{e}_1, \dots, \mathbf{e}_n$. Over $\mathbb{R}$ each entry needs a real part and an imaginary part, so the basis is $\mathbf{e}_1, \dots, \mathbf{e}_n, i\mathbf{e}_1, \dots, i\mathbf{e}_n$:
$$\dim_{\mathbb{C}}(\mathbb{C}^n) = n, \qquad \dim_{\mathbb{R}}(\mathbb{C}^n) = 2n$$

## Complex eigenvalues and eigenvectors
The technique for finding complex eigenvalues and eigenvectors is **essentially the same** as in the [[linear-algebra-4-eigenvalues-and-diagonalization#How to find|eigenvalues note]]: solve $\det(A - \lambda I) = 0$, then row reduce $A - \lambda I$ to solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$. The only difference is that the arithmetic is complex.

> [!example]- Example 1: $A = \begin{bmatrix} 1 & -2 \\ 1 & 3 \end{bmatrix}$
> Eigenvalues:
> $$
> \begin{aligned}
> \det(A - \lambda I) &= (1 - \lambda)(3 - \lambda) + 2 \\
> &= \lambda^2 - 4\lambda + 5
> \end{aligned}
> $$
> By the quadratic formula, $\lambda = \dfrac{4 \pm \sqrt{16 - 20}}{2} = 2 \pm i$.
>
> Eigenvector for $\lambda = 2 + i$:
> $$A - (2 + i)I = \begin{bmatrix} -1 - i & -2 \\ 1 & 1 - i \end{bmatrix}$$
> The rows are multiples of each other, so use the second row: $v_1 + (1 - i)v_2 = 0$. Take $v_2 = 1$, so $\mathbf{v} = (-1 + i, 1)$.
>
> Check: $A\mathbf{v} = (-3 + i, 2 + i)$, and $(2 + i)\mathbf{v} = \big((2 + i)(-1 + i), 2 + i\big) = (-3 + i, 2 + i)$.

### Conjugate pairs
However, the complex eigenvalues of a real matrix are special: **they always come in conjugate pairs**. 

If $\lambda$ is an eigenvalue with eigenvector $\mathbf{v}$, then $\bar{\lambda}$ is also an eigenvalue, with eigenvector $\bar{\mathbf{v}}$:
$$
\begin{aligned}
A\mathbf{v} &= \lambda\mathbf{v} \\
&\text{Conjugate both sides} \\
\overline{A\mathbf{v}} &= \overline{\lambda\mathbf{v}} \\
&\text{Conjugate each factor} \\
\bar{A}\bar{\mathbf{v}} &= \bar{\lambda}\bar{\mathbf{v}} \\
&\text{Since } A \text{ is real} \\
A\bar{\mathbf{v}} &= \bar{\lambda}\bar{\mathbf{v}}
\end{aligned}
$$

So once we find one complex eigenvalue and its eigenvector, **the other one comes for free** by conjugating. That means **a real $n \times n$ matrix with $n$ odd always has at least one real eigenvalue**. 

### Rotation and scaling
In polar form, multiplying by a complex number $\lambda = re^{i\theta}$ rotates by $\theta$ and scales by $r$. A real matrix with complex eigenvalues does the same thing to vectors: **complex eigenvalues mean the matrix rotates**.

The simplest such matrix is
$$C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$$
Its eigenvalues are
$$
\begin{aligned}
\det(C - \lambda I) &= (a - \lambda)^2 + b^2 = 0 \\
(a - \lambda)^2 &= -b^2 \\
\lambda &= a \pm bi
\end{aligned}
$$
$C$ acts on $(x, y)$ exactly like $\lambda = a + bi$ acts on $x + yi$:
$$C\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} ax - by \\ bx + ay \end{bmatrix}, \qquad (a + bi)(x + yi) = (ax - by) + (bx + ay)i$$
Write $\lambda$ in polar form, $a = r\cos\theta$ and $b = r\sin\theta$. Then
$$C = r\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$$
So **$C$ rotates by $\theta$ and scales by $r = |\lambda|$**.

> [!example]- Example 2: $C = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$
> Match it with $\begin{bmatrix} a & -b \\ b & a \end{bmatrix}$: $a = 1$ and $b = -1$, so $\lambda = 1 \pm i$.
>
> For $\lambda = a + bi = 1 - i$: $r = |\lambda| = \sqrt{1 + 1} = \sqrt{2}$ and $\theta = -45°$.
>
> So $C$ rotates by 45° clockwise and grows by $\sqrt{2}$.

![Figure: applying $C$ from Example 2 again and again, starting from $\mathbf{x}0 = (1, 0)$.](/images/linear-algebra/la-complex-eigenvalue-spiral.png)
*Figure: applying $C$ from Example 2 again and again, starting from $\mathbf{x}_0 = (1, 0)$.*

Start with $\mathbf{x}_0 = (1, 0)$ and keep applying $C$: $\mathbf{x}_1 = C\mathbf{x}_0$, $\mathbf{x}_2 = C\mathbf{x}_1$, and so on. Each new vector is the previous one **turned 45° clockwise and $\sqrt{2}$ times longer**, so the lengths go $1, \sqrt{2}, 2, 2\sqrt{2}, 4$. 

The length $r = |\lambda|$ decides which way it goes:
- $r < 1$: each vector is shorter, so the tips spiral in toward 0.
- $r = 1$: the length stays the same, so the tips go around a circle.
- $r > 1$: each vector is longer, so the tips spiral out, as in Example 2.

---
Complex eigenvalues showed that some matrices rotate instead of stretch, and to handle them we moved from $\mathbb{R}^n$ to $\mathbb{C}^n$.

So far, everything has been algebra: we still can't measure how long a vector is or the angle between two vectors. Next, we'll bring in **geometry**.
