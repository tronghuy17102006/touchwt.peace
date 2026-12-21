// touchwt.peace - Product, Post & User Data Management
// Data is stored in localStorage for admin control

const CATEGORY_NAMES = {
  'do-ngu-nu': 'Đồ ngủ nữ',
  'do-ngu-nam': 'Đồ ngủ nam',
  'do-ngu-doi': 'Đồ ngủ đôi',
  'bo-suu-tap': 'Bộ sưu tập',
  'set-qua-tang': 'Set quà tặng',
  'ao-nu': 'Áo nữ',
  'quan-nu': 'Quần nữ',
  'vay-dam': 'Váy & Đầm',
  'ao-khoac': 'Áo khoác',
  'phu-kien': 'Phụ kiện'
};

const DEFAULT_POSTS = [
  {
    id: 1,
    title: "Quà Giáng sinh đồ ngủ cho người yêu – Món quà nhỏ, ý nghĩa lớn",
    date: "22/12/2026",
    image: "images/Ảnh bìa bài số 1.jpg",
    excerpt: "Quà Giáng sinh đồ ngủ cho người yêu hiện nay được khá nhiều bạn trẻ quan tâm. Đó không chỉ là món quà mà còn thể hiện sự tinh tế, quan tâm đến giấc ngủ của người mình thương.",
    content: `
      <p><strong>Quà Giáng sinh đồ ngủ cho người yêu hiện nay được khá nhiều bạn trẻ quan tâm. Đó không chỉ là món quà mà còn thể hiện sự tinh tế, quan tâm đến giấc ngủ của người mình thương.</strong></p>

      <h3>1. <a href="shop.html?category=do-ngu-doi" style="color:#1a73e8; text-decoration:underline;">Đồ ngủ đôi</a> – Món quà thể hiện tình cảm được nhiều người lựa chọn</h3>
      <p><a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Quà Giáng sinh đồ ngủ cho người yêu</a> thì đồ ngủ đôi là một lựa chọn khá phù hợp đối với các cặp đôi muốn mua thể hiện tình cảm của mình. Và đương nhiên trong dịp Giáng sinh sắp tới đây cũng được coi là một món quà ngọt ngào, thể hiện sự quan tâm của mình đối với bạn đời. Những bộ đồ có thiết kế đồng điệu về màu sắc, kiểu dáng hoặc họa tiết sẽ tạo nên sự gắn kết mà không cần quá cầu kỳ. Ngọt ngào, lãng mạn trong tình cảm không ở đâu xa, nó luôn hiện hữu trong cuộc sống hằng ngày. Một bộ đồ ngủ đôi tuy nhỏ nhưng có thể tô điểm thêm tình cảm giữa các cặp đôi. Trong dịp Giáng sinh, shop đặc biệt đưa ra đồ ngủ đôi lấy dịp Giáng sinh làm cảm hứng thiết kế.</p>
      <figure style="text-align:center; margin:20px 0;">
        <img src="images/Ảnh số 1 bài số 1.jpg" alt="Đồ ngủ đôi đỏ trong dịp Giáng sinh" style="width:100%; max-width:560px; border-radius:10px; display:block; margin:0 auto;">
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Đồ ngủ đôi đỏ trong dịp Giáng sinh</figcaption>
      </figure>

      <h3>2. <a href="shop.html?category=set-qua-tang" style="color:#1a73e8; text-decoration:underline;">Set quà tặng đồ ngủ</a> – Tinh tế, tử tế và thực tế</h3>
      <p><a href="post.html?id=1" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Quà Giáng sinh đồ ngủ cho người yêu</a> nếu quá khó để đưa ra lựa chọn giữa hàng ngàn lựa chọn thì hãy đến với set quà tặng đồ ngủ của shop. Set quà được đóng gói chỉn chu, đẹp mắt tạo cảm giác tinh tế. Người nhận được món quà sẽ có cảm giác hồi hộp, tò mò về món quà. Một set đồ ngủ chỉn chu cũng thể hiện sự tử tế của người tặng khi quan tâm đến giấc ngủ của người nhận được set quà. Còn thực tế ở đây chính là xuất phát từ nhu cầu muốn được chìm trong một giấc ngủ thoải mái, dễ chịu của con người.</p>
      <figure style="text-align:center; margin:20px 0;">
        <img src="images/Ảnh số 2 bài số 1.jpg" alt="Set quà tặng đồ ngủ cho nữ màu be" style="width:100%; max-width:560px; border-radius:10px; display:block; margin:0 auto;">
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Set quà tặng đồ ngủ cho nữ màu be</figcaption>
      </figure>

      <h3>3. <a href="shop.html?category=do-ngu" style="color:#1a73e8; text-decoration:underline;">Đồ ngủ dành cho nam, nữ</a> – Đa dạng lựa chọn cho khách hàng</h3>
      <p><a href="post.html?id=2" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Quà Giáng sinh đồ ngủ cho người yêu</a> trong trường hợp bạn là người am hiểu về sở thích của người ấy, bạn có thể lựa chọn những sản phẩm đồ ngủ đa dạng hơn trong danh mục đồ ngủ nam, nữ của shop. Đối với nữ giới, những mẫu pijama thanh lịch, đồ ngủ satin mềm mại hoặc thiết kế nhẹ nhàng sẽ là lựa chọn đáng cân nhắc. Trong khi đó, đồ ngủ nam thường được ưu tiên về sự đơn giản, thoải mái và thuận tiện khi sử dụng. Một món quà được chọn đúng nhu cầu chắc chắn sẽ khiến người nhận cảm nhận được sự quan tâm chân thành.</p>
      <figure style="text-align:center; margin:20px 0;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:680px; margin:0 auto;">
          <img src="images/Ảnh số 3 bài số 1.jpg" alt="Đồ ngủ nam" style="width:100%; border-radius:10px; display:block;">
          <img src="images/Ảnh số 4 bài số 1.jpg" alt="Đồ ngủ nữ" style="width:100%; border-radius:10px; display:block;">
        </div>
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Đồ ngủ nam, nữ</figcaption>
      </figure>

      <h3>4. Chọn quà Giáng sinh thế nào để người nhận thêm hài lòng?</h3>
      <p><a href="post.html?id=3" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Quà giáng sinh đồ ngủ cho người yêu</a> vừa đẹp mắt vừa phù hợp với người nhận, bạn nên lưu ý một số điều sau:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Tìm hiểu sở thích:</strong> Chọn màu sắc, kiểu dáng mà người yêu thường yêu thích.</li>
        <li><strong>Chú ý kích cỡ:</strong> Tìm hiểu size thường mặc để tránh chọn sản phẩm quá rộng hoặc quá chật.</li>
        <li><strong>Quan tâm chất liệu:</strong> Ưu tiên chất liệu mềm mại, thoáng mát và phù hợp với nhu cầu sử dụng.</li>
        <li><strong>Chú trọng cách đóng gói:</strong> Một chiếc hộp quà xinh xắn cùng tấm thiệp nhỏ sẽ khiến món quà thêm phần ý nghĩa.</li>
      </ul>

      <h3>5. Món quà nhỏ, gửi gắm yêu thương trong mùa Giáng sinh</h3>
      <p><a href="post.html?id=4" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Quà giáng sinh đồ ngủ cho người yêu</a> không chỉ là dịp trao nhau những món quà mà còn là cơ hội để thể hiện sự quan tâm đến những người quan trọng trong cuộc sống. Một bộ đồ ngủ đôi, một set quà được chuẩn bị cẩn thận hay một bộ đồ ngủ phù hợp với sở thích của người yêu đều có thể trở thành món quà đáng nhớ. Hy vọng những gợi ý trên sẽ giúp bạn tìm được món quà phù hợp dành tặng người thương trong mùa Noel này.</p>
      <p>Bạn có thể khám phá các mẫu đồ ngủ tại shop để tìm kiểu dáng và màu sắc phù hợp với sở thích của mình.</p>
      <p><strong>Tham khảo ngay:</strong> <a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Khám phá các mẫu đồ ngủ tại shop.</a></p>
      <p>Đừng để Giáng sinh trôi qua với những món quà quen thuộc. Ghé thăm shop và lựa chọn một món quà nhỏ nhưng chứa đựng thật nhiều yêu thương nhé!</p>
    `,
    link: "post.html?id=1"
  },

  {
    id: 2,
    title: "Cách giặt đồ ngủ lụa đúng cách – Giữ vải luôn mềm mại, bền đẹp",
    date: "22/12/2026",
    image: "images/Ảnh bìa bài số 2.jpg",
    excerpt: "Cách giặt đồ ngủ lụa sao cho có thể sử dụng được lâu luôn được khách hàng quan tâm. Bài viết này sẽ hướng dẫn cách bảo quản và giặt đồ ngủ lụa đúng cách.",
    content: `
      <p><strong>Cách giặt đồ ngủ lụa sao cho có thể sử dụng được lâu luôn được khách hàng quan tâm. Chính vì thế bài viết này sẽ cung cấp thông tin để bảo quản cũng như giặt đồ ngủ lụa đúng cách.</strong></p>

      <h3>1. Vì sao cần giặt và bảo quản đồ ngủ lụa đúng cách?</h3>
      <p><a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Cách giặt đồ ngủ lụa</a>, lụa là chất liệu được yêu thích bởi cảm giác mềm mại, nhẹ và có độ rũ đẹp. Tuy nhiên, tùy thuộc vào thành phần sợi và cách dệt, mỗi loại vải lụa có thể có yêu cầu chăm sóc khác nhau. Việc giặt không đúng cách, sử dụng chất tẩy mạnh hoặc phơi dưới ánh nắng gay gắt có thể khiến vải nhanh xuống cấp. Vì vậy, chăm sóc đồ ngủ lụa đúng cách sẽ giúp sản phẩm duy trì vẻ ngoài đẹp và cảm giác thoải mái khi sử dụng.</p>
      <figure style="text-align:center; margin:20px 0;">
        <img src="images/Ảnh số 2 bài 2.jpg" alt="Đồ ngủ lụa nữ" style="width:100%; max-width:560px; border-radius:10px; display:block; margin:0 auto;">
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Đồ ngủ lụa nữ</figcaption>
      </figure>

      <h3>2. Hướng dẫn cách giặt đồ ngủ lụa đúng cách</h3>
      <p><a href="post.html?id=2" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Cách giặt đồ ngủ lụa</a> chi tiết:</p>

      <p><strong>Bước 1: Kiểm tra nhãn hướng dẫn giặt</strong></p>
      <p>Trước khi giặt, hãy kiểm tra nhãn hướng dẫn trên sản phẩm. Đây là bước quan trọng vì không phải loại vải nào được gọi là lụa cũng có cách giặt giống nhau. Một số sản phẩm có thể giặt tay, giặt máy ở chế độ nhẹ hoặc chỉ phù hợp với giặt khô. Hãy ưu tiên hướng dẫn của nhà sản xuất để tránh làm hỏng chất liệu.</p>

      <p><strong>Bước 2: Ưu tiên giặt tay nhẹ nhàng</strong></p>
      <p>Nếu nhãn sản phẩm cho phép giặt tay, bạn nên thực hiện theo cách sau:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li>Sử dụng nước mát hoặc nước có nhiệt độ phù hợp theo hướng dẫn trên nhãn.</li>
        <li>Hòa tan một lượng nhỏ nước giặt dịu nhẹ.</li>
        <li>Nhúng sản phẩm vào nước và nhẹ nhàng làm sạch.</li>
        <li>Không vò mạnh, chà xát hoặc vắt xoắn vải.</li>
        <li>Xả lại nhẹ nhàng để loại bỏ xà phòng.</li>
      </ul>
      <p>Giặt nhẹ nhàng giúp hạn chế tác động mạnh lên sợi vải, giữ cho đồ ngủ luôn mềm mại và hạn chế biến dạng.</p>
      <figure style="text-align:center; margin:20px 0;">
        <img src="images/Ảnh số 3 bài 2.jpg" alt="Hình minh họa giặt tay bộ đồ ngủ lụa trong chậu nước sạch" style="width:100%; max-width:560px; border-radius:10px; display:block; margin:0 auto;">
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Hình minh họa giặt tay bộ đồ ngủ lụa trong chậu nước sạch</figcaption>
      </figure>

      <p><strong>Bước 3: Giặt máy đúng chế độ nếu sản phẩm cho phép</strong></p>
      <p>Trong trường hợp nhãn sản phẩm cho phép giặt máy, bạn nên lưu ý:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li>Cho đồ ngủ vào túi giặt riêng để hạn chế ma sát.</li>
        <li>Chọn chế độ giặt nhẹ hoặc chế độ dành cho đồ mỏng.</li>
        <li>Sử dụng nước giặt dịu nhẹ.</li>
        <li>Không giặt chung với quần áo có khóa kéo, móc cài hoặc bề mặt thô ráp.</li>
        <li>Tránh sử dụng chế độ vắt mạnh.</li>
      </ul>
      <p>Nếu sản phẩm có yêu cầu giặt riêng hoặc giặt khô, không nên tự ý giặt máy.</p>

      <p><strong>Bước 4: Phơi đồ ngủ lụa đúng cách</strong></p>
      <p>Sau khi giặt, bạn nên để sản phẩm ráo nước tự nhiên, tránh vắt xoắn mạnh. Khi phơi, hãy chọn nơi thoáng gió, tránh ánh nắng trực tiếp trong thời gian dài. Không nên sử dụng nhiệt độ cao để làm khô vải vì có thể ảnh hưởng đến chất liệu và hình dáng sản phẩm.</p>

      <h3>3. Những sai lầm cần tránh khi giặt đồ ngủ lụa</h3>
      <p><a href="post.html?id=3" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Cách giặt đồ ngủ lụa</a> để hạn chế tình trạng vải nhanh xuống cấp, bạn nên tránh một số thói quen sau:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Sử dụng nước quá nóng:</strong> Nhiệt độ cao có thể ảnh hưởng đến một số loại sợi và cấu trúc vải.</li>
        <li><strong>Dùng chất tẩy rửa mạnh:</strong> Các chất tẩy mạnh có thể làm ảnh hưởng đến màu sắc và chất liệu.</li>
        <li><strong>Vò hoặc vắt xoắn mạnh:</strong> Dễ khiến vải bị nhăn, biến dạng hoặc hư hỏng.</li>
        <li><strong>Phơi dưới nắng gắt:</strong> Có thể làm màu vải nhanh phai và ảnh hưởng đến độ bền.</li>
        <li><strong>Ủi ở nhiệt độ quá cao:</strong> Nếu cần là ủi, hãy kiểm tra nhãn hướng dẫn và sử dụng mức nhiệt phù hợp.</li>
      </ul>

      <h3>4. Mẹo bảo quản đồ ngủ lụa luôn mềm mại, bền đẹp</h3>
      <p><a href="post.html?id=4" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Cách giặt đồ ngủ lụa</a> ngoài việc giặt đúng cách, bạn cũng nên chú ý đến cách bảo quản sản phẩm sau mỗi lần sử dụng:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li>Gấp đồ ngủ gọn gàng hoặc treo bằng móc phù hợp.</li>
        <li>Bảo quản ở nơi khô ráo, thoáng mát.</li>
        <li>Không để sản phẩm tiếp xúc lâu với những vật sắc nhọn hoặc bề mặt dễ gây xước vải.</li>
        <li>Giặt riêng khi cần thiết để hạn chế lem màu.</li>
        <li>Không cất đồ khi sản phẩm còn ẩm.</li>
      </ul>
      <p>Những thói quen nhỏ này sẽ giúp bạn chăm sóc đồ ngủ tốt hơn và duy trì vẻ đẹp của sản phẩm trong quá trình sử dụng.</p>

      <h3>5. Lựa chọn đồ ngủ lụa – Thêm thoải mái cho những giờ nghỉ ngơi</h3>
      <p><a href="post.html?id=1" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Cách giặt đồ ngủ lụa</a> đúng cách một bộ đồ ngủ đẹp không chỉ giúp bạn cảm thấy tự tin mà còn mang đến cảm giác dễ chịu sau một ngày dài. Nếu yêu thích phong cách nhẹ nhàng, thanh lịch, đồ ngủ lụa là một lựa chọn đáng tham khảo.</p>
      <p>Bạn có thể khám phá các mẫu đồ ngủ tại shop để tìm kiểu dáng và màu sắc phù hợp với sở thích của mình.</p>
      <p><strong>Tham khảo ngay:</strong> <a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Khám phá các mẫu đồ ngủ tại shop.</a></p>
      <p>Hy vọng những chia sẻ trên sẽ giúp bạn biết cách giặt và bảo quản đồ ngủ lụa đúng cách, để mỗi sản phẩm luôn giữ được vẻ đẹp và sự mềm mại theo thời gian!</p>
    `,
    link: "post.html?id=2"
  },

  {
    id: 3,
    title: "Đồ ngủ nữ đẹp – Bí quyết lựa chọn kiểu dáng và chất liệu phù hợp",
    date: "22/12/2026",
    image: "images/Ảnh bìa bài số 3.jpg",
    excerpt: "Đồ ngủ nữ không chỉ là trang phục mặc khi đi ngủ mà còn giúp phái đẹp cảm thấy thoải mái, tự tin và thư giãn sau một ngày dài.",
    content: `
      <p><strong>Đồ ngủ nữ không chỉ là trang phục mặc khi đi ngủ mà còn giúp phái đẹp cảm thấy thoải mái, tự tin và thư giãn sau một ngày dài. Một bộ đồ ngủ phù hợp cần đáp ứng cả yếu tố thẩm mỹ lẫn sự dễ chịu khi sử dụng.</strong></p>

      <h3>1. Lựa chọn đồ ngủ nữ theo chất liệu</h3>
      <p><a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nữ</a> thì chất liệu là một trong những yếu tố quan trọng khi lựa chọn đồ ngủ. Một bộ đồ có chất liệu phù hợp sẽ giúp cơ thể dễ chịu hơn trong suốt thời gian nghỉ ngơi.</p>
      <p><strong>Đồ ngủ cotton – Thoáng mát và dễ chịu</strong></p>
      <p>Cotton là chất liệu được nhiều người yêu thích nhờ khả năng thấm hút tốt, mềm mại và tương đối thoáng khí. Đây là lựa chọn phù hợp với những bạn nữ thích sự đơn giản, thoải mái và có nhu cầu sử dụng hằng ngày. Những bộ đồ ngủ cotton thường có thiết kế trẻ trung, dễ mặc và dễ phối hợp với nhiều kiểu dáng khác nhau.</p>
      <p><strong>Đồ ngủ lụa – Nhẹ nhàng và sang trọng</strong></p>
      <p>Đồ ngủ lụa thường được yêu thích bởi cảm giác mềm mại, nhẹ và vẻ ngoài tinh tế. Những thiết kế từ lụa phù hợp với người yêu thích phong cách thanh lịch, nhẹ nhàng. Tuy nhiên, khi lựa chọn đồ ngủ lụa, bạn nên chú ý đến thành phần chất liệu và hướng dẫn bảo quản để sản phẩm luôn giữ được vẻ đẹp ban đầu.</p>
      <figure style="text-align:center; margin:20px 0;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:680px; margin:0 auto;">
          <img src="images/Ảnh số 1.1 bài số 3.jpg" alt="Đồ ngủ nữ lụa" style="width:100%; border-radius:10px; display:block;">
          <img src="images/Ảnh số 1.2 bài số 3.jpg" alt="Đồ ngủ nữ cotton" style="width:100%; border-radius:10px; display:block;">
        </div>
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Đồ ngủ nữ cotton và lụa</figcaption>
      </figure>

      <h3>2. Lựa chọn kiểu dáng đồ ngủ nữ phù hợp</h3>
      <p><a href="post.html?id=3" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nữ</a> bên cạnh chất liệu, kiểu dáng cũng ảnh hưởng đến cảm giác thoải mái và phong cách của người mặc.</p>
      <p><strong>Pijama nữ – Đơn giản và thanh lịch</strong></p>
      <p>Pijama là kiểu đồ ngủ quen thuộc với thiết kế áo và quần đồng bộ. Kiểu dáng này phù hợp với những bạn nữ yêu thích sự kín đáo, gọn gàng nhưng vẫn muốn giữ vẻ ngoài nữ tính. Bạn có thể lựa chọn pijama dài tay khi thời tiết se lạnh hoặc pijama ngắn tay khi thời tiết nóng hơn.</p>
      <p><strong>Bộ đồ ngủ ngắn – Trẻ trung và thoải mái</strong></p>
      <p>Những bộ đồ ngủ ngắn thường có thiết kế áo ngắn tay hoặc hai dây kết hợp với quần short. Đây là lựa chọn phù hợp với những bạn thích sự gọn nhẹ, thoáng mát và năng động.</p>
      <figure style="text-align:center; margin:20px 0;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:680px; margin:0 auto;">
          <img src="images/Ảnh số 2 bài số 3.jpg" alt="Pijama nữ" style="width:100%; border-radius:10px; display:block;">
          <img src="images/Ảnh số 1.1 bài số 3.jpg" alt="Bộ ngủ ngắn nữ" style="width:100%; border-radius:10px; display:block;">
        </div>
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Các kiểu dáng đồ ngủ nữ gồm pijama và bộ ngủ ngắn</figcaption>
      </figure>

      <h3>3. Lựa chọn màu sắc đồ ngủ theo sở thích</h3>
      <p><a href="post.html?id=4" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nữ</a> thì màu sắc cũng là yếu tố giúp bộ đồ ngủ trở nên nổi bật và thể hiện phong cách riêng của mỗi người.</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Màu trắng, kem:</strong> Mang lại cảm giác nhẹ nhàng, tinh tế và dễ phối hợp.</li>
        <li><strong>Màu hồng:</strong> Tạo vẻ ngoài nữ tính, ngọt ngào và đáng yêu.</li>
        <li><strong>Màu đỏ:</strong> Nổi bật, ấm áp và phù hợp với những dịp lễ hội.</li>
        <li><strong>Màu xanh:</strong> Mang đến cảm giác dịu mắt, trẻ trung và thư giãn.</li>
        <li><strong>Màu đen:</strong> Tạo phong cách thanh lịch, đơn giản và dễ sử dụng.</li>
      </ul>
      <p>Bạn không nhất thiết phải chọn màu sắc theo xu hướng. Hãy ưu tiên những gam màu khiến bản thân cảm thấy yêu thích và tự tin khi mặc.</p>
      <figure style="text-align:center; margin:20px 0;">
        <img src="images/Ảnh số 3 bài số 3.png" alt="Bộ sưu tập đồ ngủ nữ với nhiều màu sắc dành cho phái đẹp" style="width:100%; max-width:560px; border-radius:10px; display:block; margin:0 auto;">
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Bộ sưu tập đồ ngủ nữ với nhiều màu sắc dành cho phái đẹp.</figcaption>
      </figure>

      <h3>4. Những lưu ý khi mua đồ ngủ nữ</h3>
      <p><a href="post.html?id=1" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nữ</a> thì đa dạng nhưng làm cách nào để bạn có thể lựa chọn được một bộ đồ ngủ phù hợp, bạn nên chú ý một số tiêu chí sau:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Chọn đúng kích cỡ:</strong> Ưu tiên sản phẩm vừa vặn, không quá chật hoặc gây khó chịu khi vận động.</li>
        <li><strong>Ưu tiên chất liệu phù hợp:</strong> Chọn chất liệu dựa trên thời tiết, sở thích và nhu cầu sử dụng.</li>
        <li><strong>Kiểm tra đường may:</strong> Quan sát các đường may, phần cổ áo, tay áo và cạp quần để đảm bảo sản phẩm được hoàn thiện tốt.</li>
        <li><strong>Lựa chọn kiểu dáng phù hợp:</strong> Cân nhắc thói quen sinh hoạt và phong cách cá nhân.</li>
        <li><strong>Chú ý cách bảo quản:</strong> Đọc hướng dẫn giặt để giữ sản phẩm luôn sạch đẹp và bền lâu.</li>
      </ul>

      <h3>5. Khám phá những mẫu đồ ngủ nữ tại shop</h3>
      <p><a href="post.html?id=2" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nữ</a> thì một bộ đồ ngủ đẹp không nhất thiết phải có thiết kế cầu kỳ. Đôi khi, sự thoải mái đến từ chất liệu phù hợp, kiểu dáng vừa vặn và màu sắc mà bạn yêu thích. Nếu bạn đang tìm kiếm những mẫu đồ ngủ nữ vừa đẹp mắt vừa phù hợp với nhu cầu sử dụng hằng ngày, hãy ghé thăm danh mục sản phẩm của shop để tham khảo thêm nhiều lựa chọn.</p>
      <p><strong>Khám phá ngay:</strong> <a href="shop.html?category=do-ngu-nu" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Bộ sưu tập đồ ngủ nữ tại shop.</a></p>
      <p>Hy vọng những chia sẻ trên sẽ giúp bạn dễ dàng lựa chọn được bộ đồ ngủ phù hợp, để mỗi ngày đều có những giây phút nghỉ ngơi thật thoải mái và dễ chịu!</p>
    `,
    link: "post.html?id=3"
  },

  {
    id: 4,
    title: "Đồ ngủ nam đẹp – Cách lựa chọn kiểu dáng và chất liệu phù hợp",
    date: "22/12/2026",
    image: "images/Ảnh bìa bài số 4.jpg",
    excerpt: "Đồ ngủ nam ngày càng được nhiều người quan tâm bởi không chỉ mang lại sự thoải mái khi nghỉ ngơi mà còn giúp phái mạnh cảm thấy gọn gàng, tự tin ngay cả khi ở nhà.",
    content: `
      <p><strong>Đồ ngủ nam ngày càng được nhiều người quan tâm bởi không chỉ mang lại sự thoải mái khi nghỉ ngơi mà còn giúp phái mạnh cảm thấy gọn gàng, tự tin ngay cả khi ở nhà.</strong></p>

      <h3>1. Lựa chọn đồ ngủ nam theo chất liệu</h3>
      <p><a href="index.html" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nam</a> thì chất liệu là yếu tố quan trọng ảnh hưởng trực tiếp đến cảm giác khi mặc. Vì vậy, bạn nên cân nhắc nhu cầu sử dụng và đặc điểm của từng loại vải trước khi lựa chọn.</p>
      <p><strong>Đồ ngủ cotton – Thoáng mát và dễ sử dụng</strong></p>
      <p>Cotton là chất liệu quen thuộc trong các sản phẩm thời trang mặc nhà. Vải cotton thường có khả năng thấm hút tốt, tương đối thoáng khí và dễ chăm sóc. Những bộ đồ ngủ cotton phù hợp với nam giới yêu thích sự đơn giản, năng động và muốn sử dụng hằng ngày.</p>
      <p><strong>Đồ ngủ lụa – Nhẹ nhàng và tinh tế</strong></p>
      <p>Đồ ngủ lụa mang đến cảm giác nhẹ, mềm mại và vẻ ngoài sang trọng. Những thiết kế đơn giản với gam màu trung tính thường được lựa chọn bởi nam giới yêu thích phong cách tinh tế. Khi mua đồ ngủ lụa, bạn nên chú ý đến thành phần vải và hướng dẫn bảo quản để lựa chọn sản phẩm phù hợp.</p>
      <figure style="text-align:center; margin:20px 0;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:680px; margin:0 auto;">
          <img src="images/Ảnh số 1.0 bài số 4.jpg" alt="Đồ ngủ nam kẻ sọc xanh" style="width:100%; border-radius:10px; display:block;">
          <img src="images/Ảnh số 1.1 bài số 4.jpg" alt="Đồ ngủ nam lụa nâu be" style="width:100%; border-radius:10px; display:block;">
        </div>
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Đồ ngủ nam cotton và lụa</figcaption>
      </figure>

      <h3>2. Những kiểu dáng đồ ngủ nam phổ biến</h3>
      <p><a href="post.html?id=4" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nam</a> bên cạnh chất liệu, kiểu dáng cũng là yếu tố cần quan tâm khi lựa chọn đồ ngủ.</p>
      <p><strong>Pijama nam – Lịch sự và gọn gàng</strong></p>
      <p>Pijama nam thường gồm áo và quần có thiết kế đồng bộ. Kiểu dáng này phù hợp với những người yêu thích phong cách đơn giản, lịch sự nhưng vẫn thoải mái khi nghỉ ngơi. Bạn có thể lựa chọn pijama dài tay cho thời tiết se lạnh hoặc kiểu ngắn tay khi thời tiết nóng hơn.</p>
      <p><strong>Bộ đồ ngủ nam ngắn – Năng động và thoải mái</strong></p>
      <p>Bộ đồ ngủ ngắn thường gồm áo ngắn tay kết hợp với quần short. Thiết kế gọn nhẹ giúp người mặc dễ dàng vận động và phù hợp với những ngày thời tiết nóng. Đây là lựa chọn đáng tham khảo dành cho nam giới yêu thích sự đơn giản, trẻ trung.</p>
      <figure style="text-align:center; margin:20px 0;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:680px; margin:0 auto;">
          <img src="images/Ảnh số 2.0 bài số 4.jpg" alt="Pijama nam dài tay" style="width:100%; border-radius:10px; display:block;">
          <img src="images/Ảnh số 2.1 bài số 4.jpg" alt="Bộ ngủ nam ngắn" style="width:100%; border-radius:10px; display:block;">
        </div>
        <figcaption style="font-size:13.5px; color:#666; margin-top:8px; font-style:italic;">Các kiểu dáng đồ ngủ nam gồm pijama dài tay, bộ ngủ ngắn</figcaption>
      </figure>

      <h3>3. Lựa chọn màu sắc đồ ngủ nam phù hợp</h3>
      <p><a href="post.html?id=1" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nam</a> màu sắc góp phần thể hiện phong cách và sở thích của người mặc. Một số gam màu được nhiều người lựa chọn gồm:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Màu đen:</strong> Đơn giản, nam tính và dễ sử dụng.</li>
        <li><strong>Màu xanh navy:</strong> Thanh lịch, tạo cảm giác trẻ trung.</li>
        <li><strong>Màu xám:</strong> Trung tính, nhẹ nhàng và dễ phối hợp.</li>
        <li><strong>Màu trắng:</strong> Mang lại vẻ ngoài sạch sẽ, tối giản.</li>
        <li><strong>Màu be:</strong> Nhẹ nhàng, hiện đại và tinh tế.</li>
      </ul>
      <p>Nếu không thích những thiết kế quá nổi bật, bạn có thể ưu tiên các gam màu trung tính hoặc họa tiết nhỏ để dễ dàng sử dụng lâu dài.</p>

      <h3>4. Những lưu ý khi chọn mua đồ ngủ nam</h3>
      <p><a href="post.html?id=2" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nam</a>, để lựa chọn được bộ đồ ngủ phù hợp, bạn nên chú ý một số tiêu chí sau:</p>
      <ul style="padding-left:20px; margin-bottom:12px;">
        <li><strong>Chọn đúng kích cỡ:</strong> Trang phục nên vừa vặn, không quá chật để tránh gây khó chịu khi nghỉ ngơi.</li>
        <li><strong>Ưu tiên chất liệu phù hợp:</strong> Cân nhắc chất liệu dựa trên thời tiết và nhu cầu sử dụng.</li>
        <li><strong>Lựa chọn kiểu dáng:</strong> Chọn pijama, bộ ngắn hoặc bộ dài theo sở thích cá nhân.</li>
        <li><strong>Kiểm tra đường may:</strong> Chú ý phần cổ áo, tay áo, cạp quần và các đường nối.</li>
        <li><strong>Quan tâm đến cách bảo quản:</strong> Đọc hướng dẫn giặt để giữ sản phẩm luôn sạch đẹp và bền lâu.</li>
      </ul>

      <h3>5. Khám phá những mẫu đồ ngủ nam tại shop</h3>
      <p><a href="post.html?id=3" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Đồ ngủ nam</a> cần một bộ đồ ngủ phù hợp không cần quá cầu kỳ. Chỉ cần có chất liệu dễ chịu, kiểu dáng vừa vặn và màu sắc yêu thích cũng đủ giúp bạn có những giây phút nghỉ ngơi thoải mái sau một ngày dài.</p>
      <p>Nếu đang tìm kiếm đồ ngủ nam để sử dụng hằng ngày hoặc làm quà tặng cho người thân, bạn có thể tham khảo các sản phẩm tại shop để lựa chọn mẫu phù hợp.</p>
      <p><strong>Khám phá ngay:</strong> <a href="shop.html?category=do-ngu-nam" style="color:#1a73e8; text-decoration:underline; font-weight:600;">Bộ sưu tập đồ ngủ nam tại shop.</a></p>
      <p>Hy vọng những chia sẻ trên sẽ giúp bạn dễ dàng lựa chọn được bộ đồ ngủ nam phù hợp với phong cách và nhu cầu của mình. Chúc bạn luôn thoải mái và thư giãn trong từng khoảnh khắc nghỉ ngơi!</p>
    `,
    link: "post.html?id=4"
  }
];

// ========== KẾT NỐI GOOGLE SHEETS ==========
const SHEET_ID = '1B6NqoWE_2KxHWzzloduOZlwkj6CFMoPyYFZeEJK38Bg';
const SHEET_TAB = 'Trang tính1';

async function loadProductsFromSheet() {
  try {
    const url = `https://opensheet.elk.sh/${SHEET_ID}/${encodeURIComponent(SHEET_TAB)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Không tải được dữ liệu từ Sheet');
    const rows = await res.json();

    const products = rows
      .filter(r => r.name && r.price)
      .map((r, index) => ({
        id: parseInt(r.id) || (index + 1),
        name: r.name.trim(),
        sku: r.sku || `TW-${index + 1}`,
        category: (r.category || 'do-ngu-nu').trim(),
        categoryName: (r.categoryName || CATEGORY_NAMES[r.category] || 'Đồ ngủ nữ').trim(),
        price: parseInt(String(r.price).replace(/\D/g, '')) || 0,
        comparePrice: r.comparePrice ? parseInt(String(r.comparePrice).replace(/\D/g, '')) : null,
        description: r.description || '',
        material: r.material || '',
        care: r.care || '',
        images: r.images ? r.images.split(',').map(s => s.trim()).filter(Boolean) : [],
        colors: r.colors
          ? r.colors.split(',').map((c, i, arr) => {
              const name = c.trim();
              const imgs = r.images ? r.images.split(',').map(s => s.trim()).filter(Boolean) : [];
              const offset = imgs.length > arr.length ? 1 : 0;
              const colorMap = {
                'Trắng': '#FFFFFF',
                'Đen': '#222222',
                'Be': '#E8DFD0',
                'Kem': '#F5F0E1',
                'Tím': '#B39DDB',
                'Hồng': '#F48FB1',
                'Xanh': '#64B5F6',
                'Xanh lá': '#81C784',
                'Đỏ': '#E57373',
                'Vàng': '#FFF176',
                'Xám': '#9E9E9E',
                'Nâu': '#8D6E63',
                'Hồng Nhạt': '#F8C8DC',
                'Hồng Đậm': '#E75480'
              };
              return {
                name,
                code: colorMap[name] || '#E8DFD0',
                image: imgs[i + offset] || imgs[0] || '',
                stock: { S: 10, M: 10, L: 10, XL: 10 }
              };
            })
          : [{ name: 'Mặc định', code: '#E8DFD0', image: '', stock: { S: 10, M: 10, L: 10, XL: 10 } }],
        sizes: r.sizes ? r.sizes.split(',').map(s => s.trim()).filter(Boolean) : ['S', 'M', 'L', 'XL'],
        badge: r.badge ? r.badge.trim() : null,
        featured: String(r.featured).toLowerCase() === 'true',
        bestseller: String(r.bestseller).toLowerCase() === 'true',
        newArrival: String(r.newArrival).toLowerCase() === 'true'
      }));

    if (products.length > 0) {
      const oldData = localStorage.getItem('touchwt_products_v2');
      const newData = JSON.stringify(products);
      localStorage.setItem('touchwt_products_v2', newData);
      if (!oldData || oldData === '[]') {
        location.reload();
      }
      return products;
    }
  } catch (err) {
    console.error('Lỗi tải Google Sheet:', err);
  }
  return null;
}

loadProductsFromSheet();

const DEFAULT_USERS = [
  {
    id: 1,
    name: "Admin Chính",
    username: "admin",
    password: "123",
    role: "admin"
  }
];

// ========== PRODUCTS ==========
function getProducts() {
  const stored = localStorage.getItem('touchwt_products_v2');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  return [];
}

function saveProducts(products) {
  localStorage.setItem('touchwt_products_v2', JSON.stringify(products));
}

function getProductById(id) {
  return getProducts().find(p => p.id === parseInt(id));
}

// ========== BLOG POSTS ==========
function getPosts() {
  const stored = localStorage.getItem('touchwt_posts');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {
      return DEFAULT_POSTS;
    }
  }
  localStorage.setItem('touchwt_posts', JSON.stringify(DEFAULT_POSTS));
  return DEFAULT_POSTS;
}

function savePosts(posts) {
  localStorage.setItem('touchwt_posts', JSON.stringify(posts));
}

// ========== ADMIN USERS ==========
function getUsers() {
  const stored = localStorage.getItem('touchwt_users');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return DEFAULT_USERS;
    }
  }
  localStorage.setItem('touchwt_users', JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
}

function saveUsers(users) {
  localStorage.setItem('touchwt_users', JSON.stringify(users));
}

// ========== UTILS ==========
function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN').format(price) + '₫';
}

// Cart management
function getCart() {
  const cart = localStorage.getItem('danang_cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('danang_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, color, size, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find(item =>
    item.productId === productId && item.color === color && item.size === size
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color,
      size,
      quantity,
      sku: product.sku
    });
  }

  saveCart(cart);
  showToast('Đã thêm vào giỏ hàng!');
  return true;
}

function updateCartItem(index, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Promo codes
const PROMO_CODES = {
  'DANANG10': { type: 'percent', value: 10, minOrder: 0 },
  'GIAM50K': { type: 'fixed', value: 50000, minOrder: 500000 },
  'FREESHIP': { type: 'shipping', value: 0, minOrder: 699000 }
};

function applyPromo(code, subtotal) {
  const promo = PROMO_CODES[code.toUpperCase()];
  if (!promo) return { valid: false, message: 'Mã không hợp lệ' };
  if (subtotal < promo.minOrder) {
    return { valid: false, message: `Đơn hàng tối thiểu ${formatPrice(promo.minOrder)}` };
  }
  let discount = 0;
  if (promo.type === 'percent') discount = Math.round(subtotal * promo.value / 100);
  else if (promo.type === 'fixed') discount = promo.value;
  return { valid: true, discount, type: promo.type, message: 'Áp dụng thành công!' };
}
