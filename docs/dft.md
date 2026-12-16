# Density Functional Theory (DFT)

## DFT: wave function 대신 electron density를 물리량으로 사용

- **Electron density**: 전자 N개에 대한 정보가 모두 담김 (3N 차원 → 3차원)

    $$n(r)=N\int\cdots\int\left|\varphi(r,r_2,\dots,r_N)\right|^2\,dr_2\cdots dr_N$$

    - $\varphi^{\ast}(r_1,\dots,r_N)\,\varphi(r_1,\dots,r_N)$ 은 전자 N개가 각각 $r_1,\dots,r_N$ 에 있을 확률 밀도이다. 이를 전자 하나의 위치만 남기고 적분한 뒤 N을 곱하면 위치 $r$ 에서의 전자 밀도가 된다. (spin 좌표는 생략)

- **Hartree product**: 전자들이 독립적으로 orbital에 들어있다고 가정하고 전체 파동함수를 단순히 곱으로 표현한 근사

    $$\varphi(r_1,r_2,\dots,r_N)=\varphi_1(r_1)\ast\varphi_2(r_2)\ast\cdots\ast\varphi_N(r_N)$$

    $$\therefore\ n(r)=2\sum_i \varphi_i^{\ast}(r)\,\varphi_i(r)\quad (i:\ orbital)$$

    - 2를 곱해주는 이유: 하나의 오비탈에 spin 방향이 다른 전자 2개 존재하는 것을 반영

## Hohenberg-Kohn theorem: DFT의 기초가 되는 정리

- **제1정리**: total ground state energy를 전자 밀도에 대한 함수로 표현 가능하다.

    $$E=E[n(r)]$$

- **제2정리**: 에너지 범함수가 최솟값을 가질 때의 밀도가 바닥 상태의 전자 밀도이다.

    $$E[n(r)]\ge E_0[n_0(r)]$$

## Energy Functional: 시스템의 전체 에너지 상태를 나타내는 범함수

$$E[\lbrace\varphi_i\rbrace]=E_{known}[\lbrace\varphi_i\rbrace]+E_{xc}[\lbrace\varphi_i\rbrace]$$

- $E_{known}[\lbrace\varphi_i\rbrace]$ : 수식으로 쓸 수 있는 항 (알려진 값)
    - 전자의 운동에너지
    - 전자와 원자핵 간의 Coulomb 상호작용
    - 전자 간의 Coulomb 상호작용
    - 원자핵 간의 Coulomb 상호작용
- $E_{xc}[\lbrace\varphi_i\rbrace]$ (Exchange-correlation functional): 양자역학적 상호작용을 반영 (알려지지 않은 값 → 근사 필요)
- XC-functional에 대한 간단한 근사 방법
    - LDA (Local Density Approximation)
    - GGA (Generalized Gradient Approximation)

## Kohn-Sham Equation: 앞선 가정과 정리를 반영한 식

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

## Exchange-Correlation Functional: 근사가 필요한 항

- Kohn-Sham 방정식을 풀려면 $V_{XC}(r)$ 이 필요하고, $V_{XC}(r)$ 은 $E_{xc}$ 로부터 정의된다.

    $$V_{XC}(r)=\frac{\delta E_{xc}[n]}{\delta n(r)}$$

- Hohenberg-Kohn 정리는 정확한 functional이 존재한다는 것만 보장하고, 그 형태는 알려주지 않는다. → 근사 필요
- $V_H(r)$ 에는 전자가 자기 자신과 반발하는 비물리적인 항(self-interaction)이 포함되는데, 이에 대한 보정도 $V_{XC}(r)$ 에 들어간다.

### LDA (Local Density Approximation)

- 전자 밀도가 모든 위치에서 일정한 uniform electron gas의 exchange-correlation 값은 알려져 있다.
- 각 위치의 전자 밀도 $n(r)$ 에 해당하는 uniform electron gas의 값을 그 위치의 $V_{XC}$ 로 사용한다.

    $$V_{XC}(r)=V_{XC}^{electron\ gas}[n(r)]$$

### GGA (Generalized Gradient Approximation)

- 전자 밀도 $n(r)$ 과 함께 밀도의 기울기 $\nabla n(r)$ 도 사용한다.

    $$V_{XC}(r)=V_{XC}^{GGA}[n(r),\nabla n(r)]$$

- 기울기를 반영하는 방식에 따라 여러 종류가 있으며, 고체 계산에는 PBE와 PW91이 많이 사용된다.
- LDA보다 많은 정보를 사용하지만 항상 더 정확한 것은 아니다.

### Hybrid Functional

- [Hartree-Fock](quantum-chemistry.md#hartree-fock-method) 방식으로 계산한 exact exchange를 일부 섞은 functional이다.
- 대표적으로 B3LYP가 있으며, 분자 계산에 많이 사용된다.
- 주기 함수를 사용하는 고체 계산에서는 exact exchange의 계산 비용이 크다.

> 같은 구조라도 functional에 따라 결과가 달라지므로, DFT 계산 결과를 제시할 때는 사용한 functional을 함께 밝혀야 한다.

## 바닥상태 전자밀도 구하는 이유: 원자에 작용하는 힘을 쉽게 계산 가능 { #ionic-forces }

- 원자가 받는 힘 (ionic forces)을 계산하여 가장 안정적인 구조 (ionic ground state)를 도출할 수 있다.
- 안정된 구조에서 원자의 위치를 변화시킴 → 주변에 있는 다른 원자들이 어떤 힘을 받는지 계산 → 물질의 특성 예측 가능

> 'Atomic'이 아니라 'ionic'이라는 표현을 사용하는 이유: DFT 계산에서는 최외각 전자를 주요하게 다루기 때문에, 최외각 전자를 제외한 나머지 원자핵 + 안쪽 전자를 'ion'으로 구분하여 표현한다.

## DFT의 한계

- 정확한 $E_{xc}$ 를 모르기 때문에 실제 DFT 계산 결과는 Schrödinger equation의 정확한 해가 아니다.
- 오차의 크기를 직접 구할 방법이 없는 경우가 많아 실험값과 비교하여 판단한다.

### DFT가 정확하지 않은 경우

- **Excited state (들뜬 상태)**: Hohenberg-Kohn 정리는 ground state에 대한 정리이다. 들뜬 상태도 계산할 수는 있지만 바닥상태만큼의 이론적 근거는 없다.
- **Band gap**: 반도체와 절연체의 band gap을 실제보다 작게 계산한다. 표준 functional에서는 1 eV가 넘는 오차도 흔하다.
    - Band gap: 전자가 채워진 가장 높은 상태와 그다음 비어 있는 상태의 에너지 차이
- **van der Waals 상호작용**: 멀리 떨어진 전자들 사이의 correlation (long-range correlation) 때문에 생기는 약한 인력으로, LDA와 GGA는 이를 제대로 반영하지 못한다.

### 계산 가능한 크기의 한계

- 원자 수가 늘어나면 계산 비용이 빠르게 증가한다.

| 원자 수 | 계산 가능성 (교재가 출간된 2009년 기준) |
| --- | --- |
| 수십 개 | 일상적으로 가능 |
| 수백 개 | 가능하지만 어려움 |
| 1,000개 이상 | 일부 연구 그룹만 가능 |

- 실제 물질의 원자 수는 이보다 훨씬 많다. 따라서 적은 수의 원자로 얻은 결과가 실제 물질의 성질과 어떻게 연결되는지 이해하고 사용해야 한다.
