function Content ({isDark}) {
  return (
    <div
      className="content"
      style= {{
        backgroundColor: isDark ? "black" : "lightgray",
        color : isDark ? "white" : "black"
      }}
    >
      <h1>홍길동님 좋은 하루 보내세요</h1>
    </div>
  )
}

export default Content