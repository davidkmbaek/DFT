# 양자화학 계산 방법

## 계산 방법의 분류

Schrödinger equation의 근사 해를 구하는 방법은 두 가지 기준으로 나눌 수 있다.

### 기준 1: 어떤 함수로 해를 표현하는가

| | Localized function | Periodic function |
| --- | --- | --- |
| 특징 | 원자에서 멀어지면 0으로 감소 | 일정한 간격으로 반복 |
| 적합한 대상 | 고립된 분자 | 결정과 같은 bulk 물질 |
| 주로 발전한 분야 | 화학 | 물리학 |

- 결함이 없는 결정에서는 전자 밀도가 주기적으로 반복되므로 periodic function이 적합하다.
- Periodic function으로 plane wave를 사용하는 DFT를 **plane-wave DFT**라고 하며, VASP가 이 방식을 사용한다.

### 기준 2: 무엇을 계산하는가

| | DFT | Wave-function-based method |
| --- | --- | --- |
| 계산 대상 | Electron density | 전체 전자의 wave function |
| 정확도 | $E_{xc}$ 근사에 따라 제한됨 | 계산 수준을 높이면 정확한 해에 수렴 |
| 계산 비용 | 비교적 작음 | 정확도를 높일수록 급격히 증가 |

- Wave-function-based method의 출발점은 [Hartree-Fock method](#hartree-fock-method)이다.

## Hartree-Fock Method

- 전자 N개의 wave function을 하나의 Slater determinant로 근사하는 방법이다.

### Slater Determinant

- 전자는 fermion이므로 두 전자를 교환하면 wave function의 부호가 바뀌어야 한다. (antisymmetry principle)
- Hartree product는 이 조건을 만족하지 못한다. → 행렬식(determinant)을 이용해 wave function을 구성한다.
- 전자가 2개인 경우

    $$\varphi(x_1,x_2)=\frac{1}{\sqrt{2}}\det\begin{bmatrix}\chi_j(x_1)&\chi_j(x_2)\\ \chi_k(x_1)&\chi_k(x_2)\end{bmatrix}=\frac{1}{\sqrt{2}}\left[\chi_j(x_1)\chi_k(x_2)-\chi_j(x_2)\chi_k(x_1)\right]$$

    - $\chi_j(x)$ (spin orbital): 전자 하나의 wave function. $x$ 는 전자의 위치와 spin을 함께 나타낸다.

- 두 전자의 상태가 같으면 ( $\chi_j=\chi_k$ ) 값이 0이 된다. → Pauli exclusion principle을 만족한다.

### Hartree-Fock Equation

$$\left[-\frac{\hbar^2}{2m}\nabla^2+V_{ext}(r)+V_H(r)+\hat{V}_X\right]\chi_j(x)=E_j\chi_j(x)$$

- $V_H(r)$ : 전자는 다른 전자들의 영향을 평균적인 반발력으로만 받는다.
- $\hat{V}_X$ (exchange operator): Slater determinant를 사용하기 때문에 나타나는 exchange 항
- Kohn-Sham 방정식과 형태가 비슷하지만 exchange와 correlation을 다루는 방식이 다르다.

| | Exchange | Correlation |
| --- | --- | --- |
| Hartree-Fock | 정확하게 계산 | 반영하지 않음 |
| DFT (Kohn-Sham) | $E_{xc}$ 로 근사 | $E_{xc}$ 로 근사 |

### Basis Set

- 컴퓨터로 계산하기 위해 spin orbital을 정해진 함수 K개의 합으로 표현한다.

    $$\chi_j(x)=\sum_{i=1}^{K}\alpha_{j,i}\,b_i(x)$$

- **Basis set**: 사용하는 함수들의 집합 $\lbrace b_1,b_2,\dots,b_K\rbrace$
- 계수 $\alpha_{j,i}$ 를 구하면 spin orbital이 결정된다.
- K가 클수록 정확하지만 계산량도 늘어난다.

### 계산 과정

Kohn-Sham scheme과 같이 self-consistent한 해를 구할 때까지 반복한다.

1. **Step 1**: 초기 spin orbital 설정 (계수 $\alpha_{j,i}$ 의 예측 값을 사용)
2. **Step 2**: Spin orbital로 전자 밀도 $n(r)$ 을 계산
3. **Step 3**: Hartree-Fock equation을 풀어 새로운 spin orbital을 도출
4. **Step 4**: 이전 spin orbital과 비교하여 일치하면 종료, 다르면 새로 설정하여 Step 2부터 반복

## Beyond Hartree-Fock

### Electron Correlation

- Hartree-Fock은 전자 간 반발을 평균으로 다루기 때문에, 전자들이 서로의 위치에 따라 움직이는 효과(electron correlation)를 반영하지 못한다.
- **Correlation energy**: 정확한 바닥상태 에너지와 Hartree-Fock limit의 차이

    $$E_{corr}=E_0-E_{HF\ limit}$$

    - Hartree-Fock limit: 무한히 큰 basis set을 사용했을 때의 Hartree-Fock 에너지

### Correlation을 반영하는 방법

- 낮은 에너지의 orbital에 있던 전자가 높은 에너지의 orbital로 들뜬 배치(configuration)를 wave function에 섞는 방식이 많이 사용된다.

| 기준이 되는 wave function | 방법 |
| --- | --- |
| Slater determinant 1개 (post-Hartree-Fock) | CI (Configuration Interaction), CC (Coupled Cluster), MP (Møller-Plesset perturbation theory) |
| Slater determinant 여러 개 | MCSCF (Multiconfigurational Self-Consistent Field) 등 |

- **CCSD**: 전자 1개(Single)와 2개(Double)가 들뜬 경우를 반영한 CC
- **MP2**: 2차 perturbation까지 계산한 MP

### 정확도와 계산 비용

- 정확도는 두 가지로 결정된다.
    - **Level of theory**: 전자 간 상호작용을 어떤 수준으로 근사하는가 (HF, MP2, CCSD 등)
    - **Basis set**: 얼마나 많은 함수로 해를 표현하는가
- Basis set을 키워도 결과가 더 이상 변하지 않으면 basis set에 대해 수렴(converged)했다고 한다.
- 정확한 해에 가까워지려면 높은 level of theory와 큰 basis set을 함께 사용해야 한다.
- Basis function의 수가 N일 때 일반적인 계산량은 다음과 같다.
    - Hartree-Fock: $\sim N^4$
    - Coupled Cluster: $\sim N^7$ (전자 3개가 들뜬 효과까지 근사로 더한 CCSD(T) 기준)
- 이 때문에 높은 수준의 계산은 작은 분자에 주로 사용된다.
- DFT는 Hartree-Fock과 비슷한 계산 비용으로 correlation까지 근사하여 반영할 수 있어 더 큰 시스템에 많이 사용된다.
