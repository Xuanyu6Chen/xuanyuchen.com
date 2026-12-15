---
title: 'Linear Algebra (6): Inner Products'
description: ''
pubDate: 2026-12-14
series:
  id: linear-algebra
  order: 6
draft: false
---

Up to this point, we focused on the algebraic side of linear algebra - adding, scaling, spanning, and transforming vectors. That covers a lot of ground, but we haven't yet brought in geometry. 

This note brings in length and angle, using the inner product.

---
## Dot product

### Definition
For $\mathbf{x}, \mathbf{y} \in \mathbb{R}^n$,
$$\mathbf{x} \cdot \mathbf{y} = \sum_{i=1}^{n} x_i y_i = \mathbf{x}^T \mathbf{y}$$

> [!example]- Example 1 (Real): compute $\mathbf{x} \cdot \mathbf{y}$ for $\mathbf{x} = (1, 2, 3)$, $\mathbf{y} = (4, -5, 6)$
> $$\mathbf{x} \cdot \mathbf{y} = (1)(4) + (2)(-5) + (3)(6) = 4 - 10 + 18 = 12$$

For $\mathbf{z}, \mathbf{w} \in \mathbb{C}^n$,
$$\mathbf{z} \cdot \mathbf{w} = \sum_{i=1}^{n} z_i \overline{w_i} = \mathbf{w}^* \mathbf{z}$$
where $\mathbf{w}^* = \overline{\mathbf{w}}^T$ is the conjugate transpose of $\mathbf{w}$.

> [!example]- Example 2 (Complex): for $\mathbf{z} = (1 + i,\ 2)$, $\mathbf{w} = (i,\ 1 - i)$, compute $\mathbf{z} \cdot \mathbf{w}$, $\mathbf{w} \cdot \mathbf{z}$ and $\mathbf{z} \cdot \mathbf{z}$
> First, $\overline{\mathbf{w}} = (-i,\ 1 + i)$
> $$\mathbf{z} \cdot \mathbf{w} = (1 + i)(-i) + (2)(1 + i) = (1 - i) + (2 + 2i) = 3 + i$$
> Swapping the order,
> $$\mathbf{w} \cdot \mathbf{z} = (i)(1 - i) + (1 - i)(2) = (1 + i) + (2 - 2i) = 3 - i = \overline{\mathbf{z} \cdot \mathbf{w}}$$
> 
> $$\mathbf{z} \cdot \mathbf{z} = |1 + i|^2 + |2|^2 = 2 + 4 = 6$$

```python
import numpy as np

# Real
x @ y                    # x · y
np.dot(x, y)             # x · y
np.sum(x * y)            # the definition

# Complex
np.sum(z * np.conj(w))   # the definition
np.vdot(w, z)            # vdot conjugates its FIRST argument
w.conj() @ z             # w* z, the matrix form
```

### Properties
For $\mathbf{x}, \mathbf{y}, \mathbf{z} \in \mathbb{R}^n$ and $c \in \mathbb{R}$,
1. $\mathbf{x} \cdot \mathbf{y} = \mathbf{y} \cdot \mathbf{x}$ (symmetry)
2. $(\mathbf{x} + \mathbf{y}) \cdot \mathbf{z} = \mathbf{x} \cdot \mathbf{z} + \mathbf{y} \cdot \mathbf{z}$ (additivity)
3. $(c\mathbf{x}) \cdot \mathbf{y} = c(\mathbf{x} \cdot \mathbf{y}) = \mathbf{x} \cdot (c\mathbf{y})$ (homogeneity)
4. $\mathbf{x} \cdot \mathbf{x} \ge 0$, and $\mathbf{x} \cdot \mathbf{x} = 0 \iff \mathbf{x} = \mathbf{0}$ (positivity)

For $\mathbf{z}, \mathbf{w}, \mathbf{u} \in \mathbb{C}^n$ and $c \in \mathbb{C}$,
1. $\mathbf{z} \cdot \mathbf{w} = \overline{\mathbf{w} \cdot \mathbf{z}}$ (conjugate symmetry)
2. $(\mathbf{z} + \mathbf{w}) \cdot \mathbf{u} = \mathbf{z} \cdot \mathbf{u} + \mathbf{w} \cdot \mathbf{u}$ (additivity)
3. $(c\mathbf{z}) \cdot \mathbf{w} = c(\mathbf{z} \cdot \mathbf{w})$, but $\mathbf{z} \cdot (c\mathbf{w}) = \overline{c}\,(\mathbf{z} \cdot \mathbf{w})$ (homogeneity)
4. $\mathbf{z} \cdot \mathbf{z} = \sum_{i=1}^{n} |z_i|^2 \ge 0$, and $\mathbf{z} \cdot \mathbf{z} = 0 \iff \mathbf{z} = \mathbf{0}$ (positivity)

## Inner product

### Definition
An inner product takes two vectors $\mathbf{x}, \mathbf{y}$ in a vector space $V$ and returns a scalar, written $\langle \mathbf{x}, \mathbf{y} \rangle$. The scalars are $\mathbb{F} = \mathbb{R}$ (real space) or $\mathbb{F} = \mathbb{C}$ (complex space). For all $\mathbf{x}, \mathbf{y}, \mathbf{z} \in V$ and $c \in \mathbb{F}$, it must satisfy
1. $\langle \mathbf{x}, \mathbf{y} \rangle = \overline{\langle \mathbf{y}, \mathbf{x} \rangle}$ (conjugate symmetry)
2. $\langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle$ (additivity)
3. $\langle c\mathbf{x}, \mathbf{y} \rangle = c \langle \mathbf{x}, \mathbf{y} \rangle$ (homogeneity)
4. $\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$, and $\langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0}$ (positivity)

In a real space the bar does nothing, so axiom 1 is just $\langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle$. Only axiom 1 differs between real and complex.

The dot product is one specific inner product. **Any function that follows the four axioms can be called Inner product**. 

#### Common inner products

| Space | Real | Complex |
|---|---|---|
| $\mathbb{F}^n$, dot product | $\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^{n} x_i y_i$ | $\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^{n} x_i \overline{y_i}$ |
| $\mathbb{F}^n$, weighted (all $d_i > 0$) | $\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^{n} d_i x_i y_i$ | $\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^{n} d_i x_i \overline{y_i}$ |
| $C[a, b]$, functions | $\langle f, g \rangle = \int_a^b f(t)\, g(t)\, dt$ | $\langle f, g \rangle = \int_a^b f(t)\, \overline{g(t)}\, dt$ |
| $P_n$, polynomials ($t_0, \dots, t_n$ distinct) | $\langle p, q \rangle = \sum_{k=0}^{n} p(t_k)\, q(t_k)$ | $\langle p, q \rangle = \sum_{k=0}^{n} p(t_k)\, \overline{q(t_k)}$ |
| $M_{m \times n}$, matrices | $\langle A, B \rangle = \operatorname{tr}(B^T A) = \sum_{i,j} a_{ij} b_{ij}$ | $\langle A, B \rangle = \operatorname{tr}(B^* A) = \sum_{i,j} a_{ij} \overline{b_{ij}}$ |

> [!example]- Example 3 (Weighted): compute $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1y_1 + 3x_2y_2$ for $\mathbf{x} = (1, 2)$, $\mathbf{y} = (3, -1)$
> $$\langle \mathbf{x}, \mathbf{y} \rangle = 2(1)(3) + 3(2)(-1) = 6 - 6 = 0$$
> $$\mathbf{x} \cdot \mathbf{y} = (1)(3) + (2)(-1) = 3 - 2 = 1$$

```python
import numpy as np

# Weighted, weights d (all %3E 0)
np.sum(d * x * y)            # real
x @ np.diag(d) @ y           # real
np.sum(d * x * np.conj(y))   # complex
y.conj() @ np.diag(d) @ x    # complex
```

> [!example]- Example 4 (Functions): compute $\langle 1, t \rangle$ and $\langle t, t \rangle$ on $C[0, 1]$
> $$\langle 1, t \rangle = \int_0^1 (1)(t)\, dt = \frac{1}{2}, \qquad \langle t, t \rangle = \int_0^1 t^2\, dt = \frac{1}{3}$$

### Properties
For all $\mathbf{x}, \mathbf{y}, \mathbf{z} \in V$ and $c \in \mathbb{F}$,
1. $\langle \mathbf{x}, c\mathbf{y} + \mathbf{z} \rangle = \overline{c} \langle \mathbf{x}, \mathbf{y} \rangle + \langle \mathbf{x}, \mathbf{z} \rangle$ (in a real space, $\overline{c} = c$)
2. $\langle \mathbf{x}, \mathbf{0} \rangle = \langle \mathbf{0}, \mathbf{x} \rangle = 0$
3. $\langle \mathbf{x} + \mathbf{y}, \mathbf{x} + \mathbf{y} \rangle = \langle \mathbf{x}, \mathbf{x} \rangle + 2 \operatorname{Re} \langle \mathbf{x}, \mathbf{y} \rangle + \langle \mathbf{y}, \mathbf{y} \rangle$ (in a real space, $2 \langle \mathbf{x}, \mathbf{y} \rangle$)

### How to check an inner product
1. Check conjugate symmetry, additivity and homogeneity. 
2. Check **positivity carefully**.  

> [!example]- Example 5 (Check): show $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1y_1 + 3x_2y_2$ is an inner product on $\mathbb{R}^2$
> 1. Symmetry: $2x_1y_1 + 3x_2y_2 = 2y_1x_1 + 3y_2x_2 = \langle \mathbf{y}, \mathbf{x} \rangle$
> 2. Additivity: $\langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = 2(x_1 + y_1)z_1 + 3(x_2 + y_2)z_2 = (2x_1z_1 + 3x_2z_2) + (2y_1z_1 + 3y_2z_2) = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle$
> 3. Homogeneity: $\langle c\mathbf{x}, \mathbf{y} \rangle = 2(cx_1)y_1 + 3(cx_2)y_2 = c(2x_1y_1 + 3x_2y_2) = c \langle \mathbf{x}, \mathbf{y} \rangle$
> 4. Positivity: $\langle \mathbf{x}, \mathbf{x} \rangle = 2x_1^2 + 3x_2^2 \ge 0$, and it is $0$ only when $x_1 = x_2 = 0$, i.e. $\mathbf{x} = \mathbf{0}$
>
> All four axioms hold, so it is an inner product.

## Norm and distance

### Definition
The norm (length) of $\mathbf{x}$ in an inner product space is
$$\|\mathbf{x}\| = \sqrt{\langle \mathbf{x}, \mathbf{x} \rangle}$$

- **Unit vector:** $\|\mathbf{u}\| = 1$
- **Normalizing:** for $\mathbf{x} \ne \mathbf{0}$, $\mathbf{u} = \dfrac{\mathbf{x}}{\|\mathbf{x}\|}$ is the unit vector in the direction of $\mathbf{x}$
- **Distance:** $d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\|$

> [!example]- Example 6 (Dot product): for $\mathbf{x} = (3, 4)$ and $\mathbf{y} = (1, 2)$, find $\|\mathbf{x}\|$, normalize $\mathbf{x}$, and find $d(\mathbf{x}, \mathbf{y})$
> $$\|\mathbf{x}\| = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$$
> $$\mathbf{u} = \frac{\mathbf{x}}{\|\mathbf{x}\|} = \frac{(3, 4)}{5} = \left(\tfrac{3}{5}, \tfrac{4}{5}\right)$$
> $$\mathbf{x} - \mathbf{y} = (2, 2), \qquad d(\mathbf{x}, \mathbf{y}) = \sqrt{2^2 + 2^2} = \sqrt{8} = 2\sqrt{2}$$

```python
import numpy as np

np.linalg.norm(x)                    # ||x||, real or complex
np.sqrt(np.vdot(x, x).real)          # same, sqrt(<x, x>)
x / np.linalg.norm(x)                # normalize
np.linalg.norm(x - y)                # distance d(x, y)
```

## Inequalities

### Cauchy–Schwarz inequality
For all $\mathbf{x}, \mathbf{y}$ in an inner product space,
$$|\langle \mathbf{x}, \mathbf{y} \rangle| \le \|\mathbf{x}\| \, \|\mathbf{y}\|$$

For the dot product on $\mathbb{R}^n$,
$$|\mathbf{x} \cdot \mathbf{y}| \le \|\mathbf{x}\| \, \|\mathbf{y}\|$$

> [!example]- Example 7 (Dot product): show $(a + b + c)^2 \le 3(a^2 + b^2 + c^2)$ for all real $a, b, c$
> Let $\mathbf{x} = (a, b, c)$ and $\mathbf{y} = (1, 1, 1)$. Then
> $$\mathbf{x} \cdot \mathbf{y} = a + b + c, \qquad \|\mathbf{x}\|^2 = a^2 + b^2 + c^2, \qquad \|\mathbf{y}\|^2 = 3$$
> By Cauchy–Schwarz, $(\mathbf{x} \cdot \mathbf{y})^2 \le \|\mathbf{x}\|^2 \|\mathbf{y}\|^2$, so
> $$(a + b + c)^2 \le 3(a^2 + b^2 + c^2)$$
> Equality holds when $\mathbf{x}$ is a multiple of $(1, 1, 1)$, i.e. $a = b = c$.

### Triangle inequality
For all $\mathbf{x}, \mathbf{y}$ in an inner product space,
$$\|\mathbf{x} + \mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|$$

## Angle and orthogonality

### Angle
For nonzero $\mathbf{x}, \mathbf{y}$ in a real inner product space, the angle $\theta \in [0, \pi]$ between them is defined by
$$\cos\theta = \frac{\langle \mathbf{x}, \mathbf{y} \rangle}{\|\mathbf{x}\| \, \|\mathbf{y}\|}$$

**From Cauchy–Schwarz to the angle**
1. Start with Cauchy–Schwarz: $|\langle \mathbf{x}, \mathbf{y} \rangle| \le \|\mathbf{x}\| \, \|\mathbf{y}\|$
2. Divide both sides by $\|\mathbf{x}\| \, \|\mathbf{y}\| > 0$: $\dfrac{|\langle \mathbf{x}, \mathbf{y} \rangle|}{\|\mathbf{x}\| \, \|\mathbf{y}\|} \le 1$
3. Remove the absolute value: $-1 \le \dfrac{\langle \mathbf{x}, \mathbf{y} \rangle}{\|\mathbf{x}\| \, \|\mathbf{y}\|} \le 1$
4. On $[0, \pi]$, $\cos\theta$ takes every value in $[-1, 1]$ exactly once, so exactly one $\theta$ has this cosine.

![LA - angle and inner product](/images/linear-algebra/la-angle-and-inner-product.png)

> [!example]- Example 8 (Acute): find the angle between $\mathbf{x} = (1, 0)$ and $\mathbf{y} = (1, 1)$
> $$\cos\theta = \frac{\mathbf{x} \cdot \mathbf{y}}{\|\mathbf{x}\| \, \|\mathbf{y}\|} = \frac{1}{1 \cdot \sqrt{2}} = \frac{1}{\sqrt{2}}, \qquad \theta = \frac{\pi}{4} = 45^\circ$$
> $\mathbf{x} \cdot \mathbf{y} > 0$, so the angle is acute.

> [!example]- Example 9 (Obtuse): find the angle between $\mathbf{x} = (1, 2)$ and $\mathbf{y} = (-3, 1)$
> $$\cos\theta = \frac{(1)(-3) + (2)(1)}{\sqrt{5} \cdot \sqrt{10}} = \frac{-1}{\sqrt{50}} \approx -0.141, \qquad \theta \approx 98.1^\circ$$
> $\mathbf{x} \cdot \mathbf{y} < 0$, so the angle is obtuse.

### Orthogonal
$\mathbf{x}$ and $\mathbf{y}$ in an inner product space (real or complex) are **orthogonal**, written $\mathbf{x} \perp \mathbf{y}$, if
$$\langle \mathbf{x}, \mathbf{y} \rangle = 0$$

In a real space, this means $\cos\theta = 0$, i.e. $\theta = \dfrac{\pi}{2}$.

![LA - orthogonal vectors](/images/linear-algebra/la-orthogonal-vectors.png)

---
Orthogonality is very important in linear algebra, and we have connected it with the inner product. Next, we'll cover orthogonal sets, and projections.



