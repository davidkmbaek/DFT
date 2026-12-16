# Many Particle Problem

## Solving many particle problem in solids

- Many-body Schrödinger equation의 해를 계산해야 한다.

    $$i\hbar\frac{\partial}{\partial t}\varphi(r,t)=\hat{H}\varphi(r,t)$$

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
