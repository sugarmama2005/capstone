* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #172033;
  background: #f4f6fa;
}

header {
  background: #162947;
}

nav, main {
  max-width: 48rem;
  margin: 0 auto;
  padding: 1rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

nav a {
  color: white;
}

main a {
  color: #144c8a;
}

article {
  padding: 1rem;
  background: white;
  border: 1px solid #c6cfdb;
  border-radius: 0.5rem;
}

button {
  padding: 0.6rem 1rem;
  font: inherit;
  color: white;
  background: #162947;
  border: 1px solid #162947;
  border-radius: 0.3rem;
  cursor: pointer;
}

:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}

button:focus-visible {
  outline-color: #162947;
}
