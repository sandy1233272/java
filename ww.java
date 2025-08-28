
import java.util.Scanner;
public class ww{
public static void main(String[]args){
int a , b ,c ,d , sum = 0 ;
Scanner sc = new Scanner(System.in);
System.out.println("enter the value");
int num = sc.nextInt();

a = num%10;
b = num/10;
c = b%10;
d = b/10;

sum = a*a*a + c*c*c  + d*d*d;
System.out.println("number"+sum);
}
}