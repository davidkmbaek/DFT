# Density Functional Theory (DFT)

## DFT: wave function 대신 electron density를 물리량으로 사용 { data-toc-label="Electron Density" }

Schrödinger equation의 근사 해를 구하는 방법은 무엇을 계산하는가에 따라 나눌 수 있다.

| | DFT | Wave-function-based method |
| --- | --- | --- |
| 계산 대상 | Electron density | 전체 전자의 wave function |
| 정확도 | 사용한 근사에 따라 제한됨 | 계산 수준을 높이면 정확한 해에 수렴 |
| 계산 비용 | 비교적 작음 → 더 큰 시스템에 사용 | 정확도를 높일수록 급격히 증가 → 주로 작은 분자에 사용 |

!!! definition "정의: Electron density"

    전자 N개에 대한 정보가 모두 담김 (3N 차원 → 3차원)

    $$n(r)=N\int\cdots\int\left|\varphi(r,r_2,\dots,r_N)\right|^2\,dr_2\cdots dr_N$$

    ??? question "식의 의미"

        $\varphi^{\ast}(r_1,\dots,r_N)\,\varphi(r_1,\dots,r_N)$ 은 전자 N개가 각각 $r_1,\dots,r_N$ 에 있을 확률 밀도이다. 이를 전자 하나의 위치만 남기고 적분한 뒤 N을 곱하면 위치 $r$ 에서의 전자 밀도가 된다. (spin 좌표는 생략)

!!! definition "정의: Hartree product"

    전자들이 독립적으로 orbital에 들어있다고 가정하고 전체 파동함수를 단순히 곱으로 표현한 근사

    $$\varphi(r_1,r_2,\dots,r_N)=\varphi_1(r_1)\ast\varphi_2(r_2)\ast\cdots\ast\varphi_N(r_N)$$

    $$\therefore\ n(r)=2\sum_i \varphi_i^{\ast}(r)\,\varphi_i(r)\quad (i:\ orbital)$$

    ??? question "2를 곱해주는 이유"

        하나의 오비탈에 spin 방향이 다른 전자 2개 존재하는 것을 반영

## Hohenberg-Kohn theorem: DFT의 기초가 되는 정리 { data-toc-label="Hohenberg-Kohn Theorem" }

!!! theorem "제1정리"

    total ground state energy를 전자 밀도에 대한 함수로 표현 가능하다.

    $$E=E[n(r)]$$

!!! theorem "제2정리"

    에너지 범함수가 최솟값을 가질 때의 밀도가 바닥 상태의 전자 밀도이다.

    $$E[n(r)]\ge E_0[n_0(r)]$$

## Energy Functional: 시스템의 전체 에너지 상태를 나타내는 범함수 { data-toc-label="Energy Functional" }

!!! equation "핵심 식: Energy functional"

    $$E[\lbrace\varphi_i\rbrace]=E_{known}[\lbrace\varphi_i\rbrace]+E_{xc}[\lbrace\varphi_i\rbrace]$$

$E_{known}[\lbrace\varphi_i\rbrace]$ : 수식으로 쓸 수 있는 항 (알려진 값)

- 전자의 운동에너지
- 전자와 원자핵 간의 Coulomb 상호작용
- 전자 간의 Coulomb 상호작용
- 원자핵 간의 Coulomb 상호작용

$E_{xc}[\lbrace\varphi_i\rbrace]$ (Exchange-correlation functional): 양자역학적 상호작용을 반영 (알려지지 않은 값 → 근사 필요)

자세한 내용은 아래 [Exchange-Correlation Functional](#exchange-correlation-functional)에서 다룬다.

## Kohn-Sham Equation: 앞선 가정과 정리를 반영한 식 { data-toc-label="Kohn-Sham Equation" }

!!! equation "핵심 식: Kohn-Sham equation"

    $$\left[-\frac{\hbar^2}{2m}\nabla^2+V_{ext}(r)+V_H(r)+V_{XC}(r)\right]\varphi_i(r)=\epsilon_i\varphi_i(r)$$

- **Effective Potential**: $V_{eff}(r)=V_{ext}(r)+V_H(r)+V_{XC}(r)$
- **External Potential**, $V_{ext}(r)$ : 원자핵이 전자에 미치는 영향
- **Hartree Potential**, $V_H(r)$ : 전자 간의 평균적인 반발력
- **Exchange-correlation Potential**, $V_{XC}(r)$ : 전자들의 양자역학적 상호작용
- **Single Electron Wavefunction**, $\varphi_i$ : 특정 전자 하나의 상태를 기술

### Basis Set

컴퓨터로 Kohn-Sham 방정식을 풀기 위해 $\varphi_i$ 를 정해진 함수 K개의 합으로 표현한다.

$$\varphi_i(r)=\sum_{j=1}^{K}\alpha_{i,j}\,b_j(r)$$

!!! definition "정의: Basis set"

    사용하는 함수들의 집합 $\lbrace b_1,b_2,\dots,b_K\rbrace$

K가 클수록 정확하지만 계산량도 늘어난다. → K를 키워도 결과가 더 이상 변하지 않으면 수렴(converged)했다고 한다.

| | Localized function | Periodic function |
| --- | --- | --- |
| 특징 | 원자에서 멀어지면 0으로 감소 | 일정한 간격으로 반복 |
| 적합한 대상 | 고립된 분자 | 결정과 같은 bulk 물질 |

Periodic function으로 plane wave를 사용하는 DFT를 **plane-wave DFT**라고 하며, [VASP](vasp.md)가 이 방식을 사용한다.

### Kohn-Sham Scheme (Self-Consistency Scheme)

<div class="flow-wide" markdown>

```mermaid
---
config:
  flowchart:
    wrappingWidth: 320
    nodeSpacing: 20
    rankSpacing: 30
---
flowchart LR
    A["<b>Step 1</b><br/>초기 n(r) 설정"] --> B["<b>Step 2</b><br/>V(r) 계산<br/>Kohn‑Sham 방정식 풀기<br/>새로운 파동함수 <span style=font-family:MJXTEX-I>φ<sub>i</sub></span> 도출"]
    B --> C["<b>Step 3</b><br/>새로운 n(r) 도출"]
    C --> D["<b>Step 4</b><br/>Converged?"]
    D -->|"No"| B
    D -->|"Yes"| E(["바닥상태<br/>전자밀도"])
```

</div>

**Step 1**: 초기 $n(r)$ 설정 (전자 밀도 예측 값을 input으로 사용)

**Step 2**: $n(r)$ 을 이용해 $V(r)$ 계산하고 Kohn-Sham 방정식 풀기 → 새로운 단일전자 파동함수 $\varphi_i$ 를 도출

**Step 3**: $\varphi_i$ 로 새로운 $n(r)$ 을 도출 ( $n(r)=2\sum_i \varphi_i^{\ast}(r)\varphi_i(r)$ 식 이용)

**Step 4**: Convergence check

- If new $n(r)$ ≠ initial $n(r)$ : 새로운 $n(r)$ 설정하여 앞의 과정 반복
- If new $n(r)$ = initial $n(r)$ : $n(r)$ = stable ground state density → 최종적으로 바닥상태 전자밀도를 얻음

### 바닥상태 전자밀도 구하는 이유: 원자에 작용하는 힘을 쉽게 계산 가능 { #ionic-forces data-toc-label="원자에 작용하는 힘" }

원자가 받는 힘 (ionic forces)을 계산하여 가장 안정적인 구조 (ionic ground state)를 도출할 수 있다.

안정된 구조에서 원자의 위치를 변화시킴 → 주변에 있는 다른 원자들이 어떤 힘을 받는지 계산 → 물질의 특성 예측 가능

??? question "'Atomic'이 아니라 'ionic'이라는 표현을 사용하는 이유"

    DFT 계산에서는 최외각 전자를 주요하게 다루기 때문에, 최외각 전자를 제외한 나머지 원자핵 + 안쪽 전자를 'ion'으로 구분하여 표현한다.

## Exchange-Correlation Functional: 근사가 필요한 항 { #exchange-correlation-functional data-toc-label="Exchange-Correlation Functional" }

### Exchange와 Correlation { #exchange-correlation }

$V_H(r)$ 은 전자 간 반발력을 평균으로만 계산한다. 여기서 빠진 효과를 $E_{xc}$ 로 반영한다.

<div class="indent-list" markdown>

- **Exchange**: spin이 같은 전자들이 같은 위치에 있을 수 없어서 생기는 효과 (Pauli exclusion principle)
- **Correlation**: 전자들이 서로 반발하여 피해 다니기 때문에 생기는 효과
- **Hartree-Fock method** (wave function을 계산하는 기본적인 방법)와 DFT의 비교

    | | Exchange | Correlation |
    | --- | --- | --- |
    | Hartree-Fock | 정확하게 계산 | 반영하지 않음 |
    | DFT | 근사 | 근사 |

</div>

### LDA (Local Density Approximation)

전자 밀도가 모든 위치에서 일정한 uniform electron gas의 exchange-correlation 값은 알려져 있다.

각 위치의 전자 밀도 $n(r)$ 에 해당하는 uniform electron gas의 값을 그 위치의 $V_{XC}$ 로 사용한다.

$$V_{XC}(r)=V_{XC}^{electron\ gas}[n(r)]$$

### GGA (Generalized Gradient Approximation)

전자 밀도 $n(r)$ 과 함께 밀도의 기울기 $\nabla n(r)$ 도 사용한다.

$$V_{XC}(r)=V_{XC}^{GGA}[n(r),\nabla n(r)]$$

기울기를 반영하는 방식에 따라 여러 종류가 있으며, 고체 계산에는 PBE와 PW91이 많이 사용된다.

LDA보다 많은 정보를 사용하지만 항상 더 정확한 것은 아니다.

### Hybrid Functional

[Hartree-Fock](#exchange-correlation) 방식으로 계산한 exact exchange를 일부 섞은 functional이다.

대표적으로 B3LYP가 있으며, 분자 계산에 많이 사용된다.

주기 함수를 사용하는 고체 계산에서는 exact exchange의 계산 비용이 크다.

## DFT의 한계

!!! warning "주의"

    정확한 $E_{xc}$ 를 모르기 때문에 실제 DFT 계산 결과는 Schrödinger equation의 정확한 해가 아니다.

    오차의 크기를 직접 구할 방법이 없는 경우가 많아 실험값과 비교하여 판단한다.

### DFT가 정확하지 않은 경우

<div class="indent-list" markdown>

- **Excited state (들뜬 상태)**: Hohenberg-Kohn 정리는 ground state에 대한 정리이다. 들뜬 상태도 계산할 수는 있지만 바닥상태만큼의 이론적 근거는 없다.
- **Band gap**: 반도체와 절연체의 band gap을 실제보다 작게 계산한다. 표준 functional에서는 1 eV가 넘는 오차도 흔하다.
- **van der Waals 상호작용**: 멀리 떨어진 전자들 사이의 correlation (long-range correlation) 때문에 생기는 약한 인력으로, LDA와 GGA는 이를 제대로 반영하지 못한다.

</div>
