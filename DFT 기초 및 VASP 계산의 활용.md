# DFT 기초 및 VASP 계산 활용

## Many Particle Problem

### Solving many particle problem in solids

- 고체의 안정한 구조, 전기적 성질 등은 전자의 상태와 에너지에 따라 결정된다.
- 이러한 성질을 계산으로 예측하려면 고체를 이루는 모든 원자핵과 전자에 대한 Schrödinger equation (many-body Schrödinger equation)을 풀어야 한다.

  $$\hat{H}\varphi=E\varphi$$

- 하지만 정확한 해를 구하기 어렵다.
- Born Oppenheimer Approximation을 적용한다.
- 원자핵과 전자는 질량 차이가 크기 때문에 움직임을 따로 해석 가능하다.

  $$m_N \gg m_e:\ \varphi \to \varphi_N \ast \varphi_e$$

- Wave function을 분리했으니 먼저 전자에 대한 many-body Schrödinger equation 계산한다.
- Hamiltonian 연산자는 다음 3가지 항으로 구성된다.
  - 전자의 운동에너지 (kinetic E)
  - 전자와 원자핵의 인력 (potential E)
  - 전자 간 반발력 (potential E)

  $$H_{operator}=\underbrace{\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}}_{\text{Operator associated with kinetic energy}}+\underbrace{V(x)}_{\text{Potential energy}}$$

- N = system의 전자 개수 → 3N 차원의 Schrödinger equation 계산 (3가지 항 반영)

## Density Functional Theory (DFT)

### DFT: wave function 대신 electron density를 물리량으로 사용

- **Electron density**: 전자 N개에 대한 정보가 모두 담김 (3N 차원 → 3차원)

  $$n(r)=\varphi^{\ast}(r_1,r_2,\dots,r_N)\,\varphi(r_1,r_2,\dots,r_N)$$

- **Hartree product**: 전자들이 독립적으로 orbital에 들어있다고 가정하고 전체 파동함수를 단순히 곱으로 표현한 근사

  $$\varphi(r_1,r_2,\dots,r_N)=\varphi_1(r_1)\ast\varphi_2(r_2)\ast\cdots\ast\varphi_N(r_N)$$

  $$\therefore\ n(r)=2\sum_i \varphi_i^{\ast}(r)\,\varphi_i(r)\quad (i:\ orbital)$$

  - 2를 곱해주는 이유: 하나의 오비탈에 spin 방향이 다른 전자 2개 존재하는 것을 반영

### Hohenberg-Kohn theorem: DFT의 기초가 되는 정리

- **제1정리**: total ground state energy를 전자 밀도에 대한 함수로 표현 가능하다.

  $$E=E[n(r)]$$

- **제2정리**: 에너지 범함수가 최솟값을 가질 때의 밀도가 바닥 상태의 전자 밀도이다.

  $$E[n(r)]\ge E_0[n_0(r)]$$

### Energy Functional: 시스템의 전체 에너지 상태를 나타내는 범함수

$$E[\lbrace\varphi_i\rbrace]=E_{known}[\lbrace\varphi_i\rbrace]+E_{xc}[\lbrace\varphi_i\rbrace]$$

- $E_{known}[\lbrace\varphi_i\rbrace]$ : 전자와 원자핵의 Coulomb 힘을 반영 (알려진 값)
- $E_{xc}[\lbrace\varphi_i\rbrace]$ (Exchange-correlation functional): 양자역학적 상호작용을 반영 (알려지지 않은 값 → 근사 필요)
- XC-functional에 대한 간단한 근사 방법
  - LDA (Local Density Approximation)
  - GGA (Generalized Gradient Approximation)

### Kohn-Sham Equation: 앞선 가정과 정리를 반영한 식

$$\left[-\frac{\hbar^2}{2m}\nabla^2+V_{ext}(r)+V_H(r)+V_{XC}(r)\right]\varphi_i(r)=\epsilon_i\varphi_i(r)$$

- **Effective Potential**: $V_{eff}(r)=V_{ext}(r)+V_H(r)+V_{XC}(r)$
- **External Potential**, $V_{ext}(r)$ : 원자핵이 전자에 미치는 영향
- **Hartree Potential**, $V_H(r)$ : 전자 간의 평균적인 반발력
- **Exchange-correlation Potential**, $V_{XC}(r)$ : 전자들의 양자역학적 상호작용
- **Single Electron Wavefunction**, $\varphi_i$ : 특정 전자 하나의 상태를 기술

### Kohn-Sham Scheme (Self-Consistency Scheme)

1. **Step 1**: 초기 $n(r)$ 설정 (전자 밀도 예측 값을 input으로 사용)
2. **Step 2**: $n(r)$ 을 이용해 $V(r)$ 계산하고 Kohn-Sham 방정식 풀기 → 새로운 단일전자 파동함수 $\varphi_i$ 를 도출
3. **Step 3**: $\varphi_i$ 로 새로운 $n(r)$ 을 도출 ( $n(r)=2\sum_i \varphi_i^{\ast}(r)\varphi_i(r)$ 식 이용)
4. **Step 4**: Convergence check
   - If new $n(r)$ ≠ initial $n(r)$ : 새로운 $n(r)$ 설정하여 앞의 과정 반복
   - If new $n(r)$ = initial $n(r)$ : $n(r)$ = stable ground state density → 최종적으로 바닥상태 전자밀도를 얻음

### 바닥상태 전자밀도 구하는 이유: 원자에 작용하는 힘을 쉽게 계산 가능

- 원자가 받는 힘 (ionic forces)을 계산하여 가장 안정적인 구조 (ionic ground state)를 도출할 수 있다.
- 안정된 구조에서 원자의 위치를 변화시킴 → 주변에 있는 다른 원자들이 어떤 힘을 받는지 계산 → 물질의 특성 예측 가능

> 'Atomic'이 아니라 'ionic'이라는 표현을 사용하는 이유: DFT 계산에서는 최외각 전자를 주요하게 다루기 때문에, 최외각 전자를 제외한 나머지 원자핵 + 안쪽 전자를 'ion'으로 구분하여 표현한다.

## VASP

- VASP(Vienna Ab initio Simulation Package)는 원자 규모의 재료 모델링을 위한 컴퓨터 프로그램으로 전자 구조 및 양자 역학적 분자 역학 등의 계산이 가능하다.
- 제 1원리 (Ab initio): 다른 경험적 수량을 사용하지 않은 계산
- VASP는 밀도 함수 이론(DFT)을 이용하여 many-body Schrödinger equation의 근사 해를 계산하여 Kohn-Sham 방정식을 해결한다.
- VASP를 이용하여 물질의 volume relaxation, density of states, band structure 계산 등을 수행 가능하다.
