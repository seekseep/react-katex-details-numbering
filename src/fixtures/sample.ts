export const sampleMarkdown = `# 外積の性質

## 反交換法則

$\\mathbf{a}, \\mathbf{b} \\in \\mathbb{R}^3$ について以下が成り立ちます。

$$
\\begin{equation}
\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})
\\end{equation}
$$

:::details{title="証明をみる"}

$\\mathbf{a} = (a_1, a_2, a_3)^\\top, \\mathbf{b} = (b_1, b_2, b_3)^\\top$ とすると、外積は

$$
\\begin{equation}
\\mathbf{a} \\times \\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}
\\end{equation}
$$

と書けます。第2行と第3行を交換すると行列式は符号が反転するので

$$
\\begin{equation}
\\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ b_1 & b_2 & b_3 \\\\ a_1 & a_2 & a_3 \\end{vmatrix} = -(\\mathbf{a} \\times \\mathbf{b})
\\end{equation}
$$

ですが、左辺はまさに $\\mathbf{b} \\times \\mathbf{a}$ です。したがって

$$
\\begin{equation}
\\mathbf{a} \\times \\mathbf{b} = -(\\mathbf{b} \\times \\mathbf{a})
\\end{equation}
$$

が成立します。

:::

## 分配法則

$\\mathbf{a}, \\mathbf{b}, \\mathbf{c} \\in \\mathbb{R}^3$ について以下が成り立ちます。

$$
\\begin{equation}
\\mathbf{a} \\times (\\mathbf{b} + \\mathbf{c}) = \\mathbf{a} \\times \\mathbf{b} + \\mathbf{a} \\times \\mathbf{c}
\\end{equation}
$$
`