public class Day5_HackerRank {
    
    // Find second-largest number in an array.
    public static int fineSecondLargest(int[] arr)
    {
        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;

        for(int i=0; i<arr.length; i++)
        {
            if(arr[i]<largest && arr[i] > secondLargest)
            {
                secondLargest = arr[i];
            }
            else if(arr[i]>largest)
            {
                secondLargest = largest;
                largest = arr[i];
            }
        }
        return secondLargest;
    }

    // Reverse a string
    public static String reverseString(String str)
    {
        String reverseString ="";
        for(int i= str.length()-1; i<=0; i--)
        {
            reverseString +=str.charAt(i);
        }

        return reverseString;
    }

    // COunt vowels in a string
    public static int countVowels(String str)
    {
        int count =0;
        for(int i=0; i< str.length(); i++)
        {
            char ch = str.charAt(i);

            if(ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u')
            {
                count++;
            }
        }

        return count;
    }

 // find duplicate numbers in an array
    public static void findDuplicate(int[] arr)
    {
        for(int i=0; i<arr.length; i++)
        {
            for(int j=i+1; j<arr.length; j++)
            {
                if(arr[i]==arr[j])
                {
                    System.out.println("Duplicate number is: "+arr[i]);
                }
            }
        }
    }

    // count word fequency in a string
    public static void countWordFrequency(String str)
    {
        String[] words = str.split(" ");
        int count =0;
        for(int i=0; i<words.length; i++)
        {
            count =1;
            for(int j=i+1; j<words.length; j++)
            {
                if(words[i].equals(words[j]))
                {
                    count++;
                }
            }
            System.out.println("Word: "+words[i]+" Frequency: "+count);
        }
    }
}
