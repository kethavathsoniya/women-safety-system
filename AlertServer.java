import java.io.*;
import java.net.*;

public class AlertServer {

    public static void main(String[] args) throws Exception {

        ServerSocket server = new ServerSocket(6000);

        System.out.println("Java Alert Server Running...");

        while(true){

            Socket socket = server.accept();

            BufferedReader input =
            new BufferedReader(new InputStreamReader(socket.getInputStream()));

            String message = input.readLine();

            System.out.println("ALERT MESSAGE: " + message);

            socket.close();

        }

    }

}