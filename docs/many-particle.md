# Many Particle Problem

## Schrödinger Equation: 전자의 상태와 에너지를 구하는 식 { data-toc-label="Schrödinger Equation" }

!!! equation "핵심 식: Schrödinger equation"

    $$\hat{H}\varphi=E\varphi$$

- 원자나 분자 안에 있는 전자의 상태와 에너지는 Schrödinger equation을 풀어서 구한다.
- **Wave function**, $\varphi$ : 전자의 상태를 나타내는 함수
    - 전자의 위치는 하나의 값으로 정해지지 않고, 각 위치에서 발견될 확률로만 알 수 있다.
    - $|\varphi|^2$ 이 큰 위치일수록 전자가 발견될 확률이 높다.
    - 일반화학에서 배우는 1s, 2s, 2p orbital은 수소 원자의 Schrödinger equation을 풀어서 얻은 wave function이다.
- **Hamiltonian**, $\hat{H}$ : 전자의 운동에너지와 위치에너지를 나타내는 연산자
    - 연산자는 함수에 적용하는 계산을 뜻한다. (예: 미분)
    - 원자핵의 종류와 위치, 전자의 개수를 알면 $\hat{H}$ 를 쓸 수 있다.
- **Energy**, $E$ : 전자가 그 상태에 있을 때의 에너지 (숫자)
- 식을 푼다는 것은 $\hat{H}$ 가 주어졌을 때 식을 만족하는 $\varphi$ 와 $E$ 를 찾는 것이다.
    - 식을 만족하는 $\varphi$ 와 $E$ 의 쌍은 여러 개이다.
    - 그중 $E$ 가 가장 낮은 상태를 **ground state (바닥상태)** 라고 한다.
- 수소 원자처럼 전자가 1개이면 정확한 해를 수식으로 구할 수 있다.
- 전자가 2개 이상이면 전자끼리 서로 반발하기 때문에 정확한 해를 수식으로 구하기 어렵다. → **many-body problem (다체 문제)**

## Solving many particle problem in solids

- 고체의 안정한 구조, 전기적 성질 등은 전자의 상태와 에너지에 따라 결정된다.
- 이러한 성질을 계산으로 예측하려면 고체를 이루는 모든 원자핵과 전자에 대한 Schrödinger equation (many-body Schrödinger equation)을 풀어야 한다.

    $$\hat{H}\varphi=E\varphi$$

- 하지만 정확한 해를 구하기 어렵다.
- Born Oppenheimer Approximation을 적용한다.

!!! definition "정의: Born-Oppenheimer Approximation"

    원자핵과 전자는 질량 차이가 크기 때문에 움직임을 따로 해석 가능하다.

    $$m_N \gg m_e:\ \varphi \to \varphi_N \ast \varphi_e$$

- Wave function을 분리했으니 먼저 전자에 대한 many-body Schrödinger equation 계산한다.
- Hamiltonian 연산자는 다음 3가지 항으로 구성된다.
    - 전자의 운동에너지 (kinetic E)
    - 전자와 원자핵의 인력 (potential E)
    - 전자 간 반발력 (potential E)

    $$H_{operator}=\underbrace{\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}}_{\text{Operator associated with kinetic energy}}+\underbrace{V(x)}_{\text{Potential energy}}$$

- N = system의 전자 개수 → 3N 차원의 Schrödinger equation 계산 (3가지 항 반영)
