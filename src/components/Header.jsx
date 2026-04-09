import React, { useState } from 'react'

function Header() {

  const [likes, setLikes] = useState(500)
  const [liked, setLiked] = useState(false)

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }

    setLiked(!liked)
  }

  const [chats, setChats] = useState(46)

  const [showInput, setShowInput] = useState(false)
  const [comment, setComment] = useState("")

  const handleChat = () => {
    setShowInput(!showInput)
  }


  return (
    <div className="d-flex justify-content-center mt-3">
      <div className="card shadow" style={{ width: "350px", borderRadius: "20px" }}>

        <div className="d-flex align-items-center p-3">
          <img
            src="https://i.pinimg.com/736x/14/4b/67/144b679e64d331bb0ab2aa4716fc1451.jpg"
            alt="profile" className='profile'
            style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
          />
          <h6 className="ms-2 mb-0 gap-5">Sathya_priya_babu</h6>
          <button className='btn ms-4'>follow</button>
        </div>

        <img
          src="https://i.pinimg.com/736x/19/fc/64/19fc64faea6568dbc34cfdd211810984.jpg"
          alt="post"
          className="img-fluid"
        />

        <div className="p-3">
          <div className="d-flex gap-2  f-small">
            <button className='btn' onClick={handleLike}><i className={liked ? "bi bi-heart-fill text-danger" : "bi bi-heart"}>
              {""}{likes}</i>
            </button>

            <button className='btn' onClick={handleChat}>
              <i className="bi bi-chat"> {chats}</i>

            </button>
            <button className='btn' ><i className="bi bi-send"></i></button>
            <button className='btn ms-5'><i className="bi bi-bookmark"></i></button>

          </div>
          <p className="mb-0 text-muted">Sathya_priya_b Beautiful butterfly😍</p>
          {showInput && (
            <div className="mt-2">
              <input
                type="text"
                className="form-control"
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button
                className="btn btn-primary mt-2"
                onClick={() => {
                  setChats(chats + 1)
                  setComment("")
                }}
              >
                Post
              </button>
            </div>
          )}
          <div className="p-1 text-start">
            <p className="mb-0 text-muted small">4 hours ago</p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Header