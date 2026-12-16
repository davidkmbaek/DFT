# Kohn-Sham Equation: 앞선 가정과 정리를 반영한 식

$$\left[-\frac{\hbar^2}{2m}\nabla^2+V_{ext}(r)+V_H(r)+V_{XC}(r)\right]\varphi_i(r)=\epsilon_i\varphi_i(r)$$

- **Effective Potential**: $V_{eff}(r)=V_{ext}(r)+V_H(r)+V_{XC}(r)$
- **External Potential**, $V_{ext}(r)$ : 원자핵이 전자에 미치는 영향
- **Hartree Potential**, $V_H(r)$ : 전자 간의 평균적인 반발력
- **Exchange-correlation Potential**, $V_{XC}(r)$ : 전자들의 양자역학적 상호작용
- **Single Electron Wavefunction**, $\varphi_i$ : 특정 전자 하나의 상태를 기술

## Kohn-Sham Scheme (Self-Consistency Scheme)

1. **Step 1**: 초기 $n(r)$ 설정 (전자 밀도 예측 값을 input으로 사용)
2. **Step 2**: $n(r)$ 을 이용해 $V(r)$ 계산하고 Kohn-Sham 방정식 풀기 → 새로운 단일전자 파동함수 $\varphi_i$ 를 도출
3. **Step 3**: $\varphi_i$ 로 새로운 $n(r)$ 을 도출 ( $n(r)=2\sum_i \varphi_i^{\ast}(r)\varphi_i(r)$ 식 이용)
4. **Step 4**: Convergence check
    - If new $n(r)$ ≠ initial $n(r)$ : 새로운 $n(r)$ 설정하여 앞의 과정 반복
    - If new $n(r)$ = initial $n(r)$ : $n(r)$ = stable ground state density → 최종적으로 바닥상태 전자밀도를 얻음
