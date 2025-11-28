package dinesh.com.example.Project1.Exception;

public class ErrorResponse {
    private int status;
    private String message;

    public ErrorResponse(int value, String message) {
        this.message=message;
        this.status=value;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
