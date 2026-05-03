<% @ page language = "java" cantentType = "text/html charset=UTF-8" %>
<!DOCTYPE html>
<html>
    <head>
        <title>JSP demo</title>
        </head>
        <body>
            <h2>JSP declaration ,expression and scriplet </h2>
            <%! intcount = 0;
            string getMessage(){
                return "welcome to jsp programming";

            }
            %>
            <% count++;
            string name = request.getParameter("username");
            if (name == null){
                name = "guest";

            }
            <p><b>Message :</b><% = getMessage() %></p>
            <p><b>username :</b><% = name %></p>
            <p><b> page visit count :</b><% = count %></p>
            <p><b>current date and time :</b><% = new java.util.Date() %></p>
        </body>
        </html>